import { handleShopifyRedirects, handleShopifyRoutes } from "@shopify/hydrogen";
import {
  createCustomerAccountServerHandlers,
  CUSTOMER_ACCOUNT_AUTHORIZE_PATH,
  CUSTOMER_ACCOUNT_LOGIN_PATH,
  CUSTOMER_ACCOUNT_LOGOUT_PATH,
  CUSTOMER_ACCOUNT_REFRESH_PATH,
} from "@shopify/hydrogen/customer-account";
import { NextResponse, type NextRequest } from "next/server";

import {
  createCustomerRequestContext,
  createCustomerSessionManager,
  forwardCustomerRefreshAttempt,
  getCustomerRequestOrigin,
  getHydrogenCustomerSession,
} from "@/lib/auth/request";
import { cartHandlers, createCustomerCartHandlers } from "@/lib/cart/request";
import { getRefinedCollectionPath, isRefinedCollectionPath } from "@/lib/collections";
import { shopConfig } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import { getMarkdownRewritePath } from "@/lib/markdown/representation";
import { predictiveSearchHandlers } from "@/lib/search/request";
import { fetchCollection } from "@/lib/shopify/operations/collections/server";
import { fetchProduct } from "@/lib/shopify/operations/products/server";
import { SHOPIFY_ROUTE_TEMPLATES } from "@/lib/shopify/routing";
import { createRequestStorefrontClient } from "@/lib/shopify/storefront/server";
import { PLACEHOLDER_HANDLE } from "@/lib/static-params";

const AUTH_PATHS = new Set<string>([
  CUSTOMER_ACCOUNT_AUTHORIZE_PATH,
  CUSTOMER_ACCOUNT_LOGIN_PATH,
  CUSTOMER_ACCOUNT_LOGOUT_PATH,
  CUSTOMER_ACCOUNT_REFRESH_PATH,
]);

async function isMissingRoute(kind: string, encodedHandle: string, origin: string) {
  const handle = decodeURIComponent(encodedHandle);
  if (kind === "guides") return !getGuide(handle);
  if (kind === "collections" && handle === "all") return false;
  if (handle === PLACEHOLDER_HANDLE) return true;

  const siteOrigin = new URL(shopConfig.site.url).origin;
  const lookupOrigin =
    process.env.VERCEL_URL && (process.env.VERCEL_ENV === "preview" || origin !== siteOrigin)
      ? `https://${process.env.VERCEL_URL}`
      : siteOrigin;
  try {
    const response = await fetch(
      new URL(`/api/route-existence/${kind}/${encodedHandle}`, lookupOrigin),
      { redirect: "manual", signal: AbortSignal.timeout(3_000) },
    );
    if (response.headers.get("x-route-existence") === "1") {
      if (response.status === 204) return false;
      if (response.status === 404) return true;
    }
  } catch {
    // Protected or unavailable deployments can still check Shopify directly.
  }

  const fetchItem = kind === "products" ? fetchProduct : fetchCollection;
  return !(await fetchItem({ handle }));
}

export async function proxy(request: NextRequest): Promise<Response> {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/__shopify" || pathname === "/__shopify/") {
    return new Response(null, { headers: { "X-Robots-Tag": "noindex" }, status: 404 });
  }
  const requestContext = createCustomerRequestContext(request);
  const isAuthPath = shopConfig.auth.isEnabled && AUTH_PATHS.has(pathname);
  const customerSession =
    isAuthPath || (shopConfig.auth.isEnabled && pathname === "/api/cart")
      ? await getHydrogenCustomerSession()
      : undefined;

  const routeOptions = {
    request,
    requestContext,
    routeTemplates: SHOPIFY_ROUTE_TEMPLATES,
    storefrontClient: createRequestStorefrontClient(requestContext),
  };
  const shopifyRoute = customerSession
    ? handleShopifyRoutes({
        ...routeOptions,
        handlers: customerHandlers(customerSession, isAuthPath),
        sessionManager: createCustomerSessionManager(request),
      })
    : handleShopifyRoutes({ ...routeOptions, handlers: [cartHandlers, predictiveSearchHandlers] });
  if (shopifyRoute) return shopifyRoute;
  if (isRefinedCollectionPath(pathname)) return new Response("Not Found", { status: 404 });

  const headers = requestContext.getForwardedRequestHeaders();
  const markdownPath = getMarkdownRewritePath(request);
  const match = pathname.match(/^\/(products|collections|guides)\/([^/]+)\/?$/);
  if (!markdownPath && match && (request.method === "GET" || request.method === "HEAD")) {
    const [, kind = "", encodedHandle = ""] = match;
    let missing = false;
    try {
      missing = await isMissingRoute(kind, encodedHandle, request.nextUrl.origin);
    } catch (error) {
      if (error instanceof URIError) return new Response("Bad Request", { status: 400 });
      // Keep the page's error handling when Shopify cannot confirm existence.
    }
    if (missing) {
      if (shopConfig.redirects.shopifyNotFound.isEnabled) {
        const redirect = await handleShopifyRedirects(routeOptions);
        const location = redirect?.headers.get("location");
        if (redirect && location) {
          return NextResponse.redirect(new URL(location, request.url), {
            headers: redirect.headers,
            status: redirect.status,
          });
        }
      }
      const response = NextResponse.rewrite(new URL("/_not-found", request.url), {
        request: { headers },
        status: 404,
      });
      requestContext.applyResponseHeaders(response.headers);
      return response;
    }
  }
  const rewritePath = markdownPath ?? getRefinedCollectionPath(pathname, request.nextUrl.search);
  const response = rewritePath
    ? NextResponse.rewrite(new URL(`${rewritePath}${request.nextUrl.search}`, request.url), {
        request: { headers },
      })
    : NextResponse.next({
        request: { headers: forwardCustomerRefreshAttempt(request.nextUrl, headers) },
      });
  requestContext.applyResponseHeaders(response.headers);
  return response;
}

function customerHandlers(
  customerSession: Awaited<ReturnType<typeof getHydrogenCustomerSession>>,
  isAuthPath: boolean,
) {
  const cart = createCustomerCartHandlers(customerSession);
  if (!isAuthPath) return [cart, predictiveSearchHandlers];

  const auth = createCustomerAccountServerHandlers({
    cartServerHandlers: cart,
    customerSession,
    defaultPostLoginRedirectPathname: "/account",
    loginFailedRedirectPath: "/account/sign-in-failed",
    origin: getCustomerRequestOrigin,
    postLogoutRedirectUri: "/",
  });
  return [auth, cart, predictiveSearchHandlers];
}

export const config = {
  matcher: [
    // Only named static and metadata files skip the proxy: Shopify's dotted routes and `.md` mirrors must still match.
    "/((?!_next/static|_next/image|_next/data|_vercel|eve(?:/|$)|_eve_internal(?:/|$)|agent/ucp-profile\\.json$|apple-icon\\.png$|favicon\\.ico$|icon\\.svg$|icons/|llms\\.txt$|manifest\\.webmanifest$|og-default\\.png$|robots\\.txt$|sitemap\\.xml$|sitemap/).*)",
  ],
};
