import { createShopifyRequestContext, handleShopifyRedirects } from "@shopify/hydrogen";
import { headers } from "next/headers";
import Image from "next/image";
import { permanentRedirect, redirect } from "next/navigation";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SearchIcon } from "@/components/ui/icon";
import { Link } from "@/components/ui/link";
import { Page } from "@/components/ui/page";
import { PRIMARY_PILL, WHITE_PILL } from "@/components/ui/page-cards";
import { SectionHeading } from "@/components/ui/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { brandLogoSrc } from "@/lib/brand-logos";
import { brandDisplayName } from "@/lib/collections";
import { getFitmentBrands } from "@/lib/collections/server";
import { shopConfig } from "@/lib/config";
import { SHOPIFY_ROUTE_TEMPLATES } from "@/lib/shopify/routing";
import { createRequestStorefrontClient } from "@/lib/shopify/storefront/server";

export default function NotFoundError() {
  return (
    <Page className="flex flex-1 flex-col pt-0 md:pt-0">
      {shopConfig.redirects.shopifyNotFound.isEnabled ? (
        <Suspense fallback={null}>
          <ShopifyNotFoundRedirect />
        </Suspense>
      ) : null}
      <section className="bg-white pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12">
        <Container className="grid justify-items-center gap-6 text-center">
          <div className="grid justify-items-center gap-3">
            <p className="text-label font-medium tracking-[0.2em] text-muted-foreground uppercase">
              Error 404
            </p>
            <h1 className="font-heading text-h2">This page is not here</h1>
            <p className="max-w-xl text-body text-pretty text-muted-foreground">
              The link may be wrong, or the page has been moved. Find your scooter and see what
              fits.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button className={PRIMARY_PILL} render={<Link href="/collections" />} size="lg">
              Shop by model
            </Button>
            <Button
              className={WHITE_PILL}
              render={<Link href="/search" />}
              size="lg"
              variant="secondary"
            >
              <SearchIcon aria-hidden="true" className="size-5" />
              Search
            </Button>
          </div>
        </Container>
      </section>
      <section className="bg-white pb-12 sm:pb-16 lg:pb-24">
        <Container className="grid gap-8 sm:gap-10">
          <Suspense fallback={<BrandsSkeleton />}>
            <PopularBrands />
          </Suspense>
        </Container>
      </section>
    </Page>
  );
}

const BRAND_GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5";

function BrandsSkeleton() {
  return (
    <>
      <SectionHeading align="center" title="Shop by brand" />
      <ul aria-busy="true" className={BRAND_GRID}>
        {Array.from({ length: 5 }, (_, index) => (
          <li key={index}>
            <Skeleton className="h-16 w-full rounded-2xl" />
          </li>
        ))}
      </ul>
    </>
  );
}

async function PopularBrands() {
  const brands = await getFitmentBrands();
  if (brands.length === 0) return null;
  return (
    <>
      <SectionHeading align="center" title="Shop by brand" />
      <ul className={BRAND_GRID}>
        {brands.map((brand) => {
          const logo = brandLogoSrc(brand.handle);
          return (
            <li key={brand.handle}>
              <Link
                className="group flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-white p-3 text-center text-base font-semibold shadow-card transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transform-none"
                href={`/collections/${brand.handle}`}
              >
                {logo && (
                  <Image
                    alt=""
                    className="h-7 w-14 object-contain"
                    height={28}
                    src={logo}
                    width={56}
                  />
                )}
                <span className="min-w-0 leading-tight text-balance">
                  {brandDisplayName(brand.title)}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

async function ShopifyNotFoundRedirect() {
  const requestHeaders = await headers();
  const url = requestHeaders.get("x-storefront-url");
  if (!url) return null;

  const request = new Request(url, { headers: requestHeaders });
  const requestContext = createShopifyRequestContext({
    i18n: shopConfig.localization,
    request,
  });
  const response = await handleShopifyRedirects({
    request,
    routeTemplates: SHOPIFY_ROUTE_TEMPLATES,
    storefrontClient: createRequestStorefrontClient(requestContext),
  });
  if (!response) return null;
  const location = response.headers.get("location");
  if (!location) return null;

  if (response.status === 301 || response.status === 308) permanentRedirect(location);
  redirect(location);
}
