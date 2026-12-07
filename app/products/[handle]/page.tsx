import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ProductViewedTracker } from "@/components/analytics/trackers";
import {
  ProductDetailSection,
  ProductDetailSkeleton,
} from "@/components/product-detail/product-detail-section";
import { ProductStory, ProductFaq } from "@/components/product-detail/product-story";
import { RecentlyViewedRecorder } from "@/components/product-detail/recently-viewed";
import { RelatedProductsSection } from "@/components/product/related-products-section";
import { Container } from "@/components/ui/container";
import { Page } from "@/components/ui/page";
import { Sections } from "@/components/ui/sections";
import { shopConfig } from "@/lib/config";
import { defaultSelectedOptions, parseSelectedOptions, toSelectedOptionList } from "@/lib/product";
import { getProduct, getSearchIndexProducts } from "@/lib/product/server";
import { type SelectedOptions } from "@/lib/product/types";
import type { ProductDetails, ProductVariant } from "@/lib/product/types";
import { buildAlternates, buildOpenGraph, searchTitle } from "@/lib/seo";
import { fetchProductVariant } from "@/lib/shopify/operations/products/server";
import { PLACEHOLDER_HANDLE } from "@/lib/static-params";

// Many Shopify descriptions are one line ("OE Ladies Step."); short ones gain store facts, whole sentences only.
function describeProduct(product: ProductDetails): string {
  const sentences = [
    // Shopify text often runs sentences together ("Accessories.Image is…").
    product.seo.description?.trim().replace(/\.(?=[A-Z])/g, ". ") ||
      `Shop ${product.title} at ${shopConfig.site.name}.`,
  ];
  if (sentences[0].length >= 110) return sentences[0];
  if (product.tags?.includes("manufactured") && !/manufactured by/i.test(sentences[0])) {
    sentences.push(`Made by ${shopConfig.site.name} in its own factory since 2006.`);
  }
  sentences.push("Check fitment for your scooter model, price and stock.");
  return sentences.reduce((text, sentence) =>
    text.length + 1 + sentence.length <= 160 ? `${text} ${sentence}` : text,
  );
}

async function buildProductMetadata(handle: string, canonicalPath: string): Promise<Metadata> {
  const product = await getProduct({
    handle,
  });
  if (!product) notFound();
  const description = describeProduct(product);
  const images = product.featuredImage
    ? [
        {
          url: product.featuredImage.url,
          width: product.featuredImage.width,
          height: product.featuredImage.height,
          alt: product.featuredImage.altText,
        },
      ]
    : ["/og-default.png"];
  return {
    title:
      product.handle === "bumper-for-chetak-2501-chetak-3501-access-iqube"
        ? searchTitle("Bumper for Chetak 2501/3501, Access & iQube")
        : product.seo.title,
    description,
    alternates: buildAlternates({
      pathname: canonicalPath,
    }),
    openGraph: buildOpenGraph({
      title: product.seo.title,
      description,
      url: canonicalPath,
      images,
    }),
    twitter: {
      card: "summary_large_image",
      title: product.seo.title,
      description,
      images,
    },
  };
}

export async function generateStaticParams() {
  try {
    const { products } = await getSearchIndexProducts({ limit: 1 });
    const first = products[0];
    return [{ handle: first ? first.handle : PLACEHOLDER_HANDLE }];
  } catch {
    return [{ handle: PLACEHOLDER_HANDLE }];
  }
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  if (handle === PLACEHOLDER_HANDLE) return {};
  return buildProductMetadata(handle, `/products/${handle}`);
}

export default function ProductPage({ params, searchParams }: PageProps<"/products/[handle]">) {
  return (
    <Page className="pt-0">
      <Container className="bg-background">
        <Sections>
          <Suspense fallback={<ProductDetailSkeleton />}>
            <ProductPageContent params={params} searchParams={searchParams} />
          </Suspense>
        </Sections>
      </Container>
    </Page>
  );
}

async function ProductPageContent({
  params,
  searchParams,
}: Pick<PageProps<"/products/[handle]">, "params" | "searchParams">) {
  const { handle } = await params;
  if (handle === PLACEHOLDER_HANDLE) notFound();
  const product = await getProduct({
    handle,
  });
  if (!product) notFound();

  // Keep selection separate from the variant query so the static shell stays coherent and the picker never waits on Shopify.
  const selectedOptionsPromise: Promise<SelectedOptions> = searchParams.then(
    (resolvedSearchParams) => ({
      ...defaultSelectedOptions(product),
      ...parseSelectedOptions(product.options, resolvedSearchParams ?? {}),
    }),
  );
  const variantPromise: Promise<ProductVariant | undefined> = searchParams.then(
    async (resolvedSearchParams) => {
      if (
        Object.keys(parseSelectedOptions(product.options, resolvedSearchParams ?? {})).length === 0
      ) {
        return product.defaultVariant;
      }
      // Uncached: the selected variant's price and stock are read live per request, and caching per option combination multiplies entries by variant count.
      return fetchProductVariant({
        handle,
        selectedOptions: toSelectedOptionList({
          ...defaultSelectedOptions(product),
          ...parseSelectedOptions(product.options, resolvedSearchParams ?? {}),
        }),
      });
    },
  );
  return (
    <>
      <Suspense fallback={null}>
        <ProductViewedTracker
          product={{
            handle: product.handle,
            id: product.id,
            title: product.title,
            vendor: product.vendor,
          }}
          variantPromise={variantPromise}
        />
      </Suspense>
      <RecentlyViewedRecorder
        product={{
          featuredImage: product.featuredImage,
          handle: product.handle,
          id: product.id,
          price: product.price,
          title: product.title,
        }}
      />
      <ProductDetailSection
        product={product}
        selectedOptionsPromise={selectedOptionsPromise}
        variantPromise={variantPromise}
      />
      <ProductStory />
      <ProductFaq />
      {shopConfig.pdp.relatedProducts.isEnabled ? (
        <RelatedProductsSection handle={handle} limit={4} />
      ) : null}
    </>
  );
}
