import { type ReactNode, Suspense } from "react";

import { CollectionViewedTracker } from "@/components/analytics/trackers";
import { BrowseResultsFallback } from "@/components/collections/browse";
import { CollectionGuide } from "@/components/collections/collection-guide";
import { CollectionBrowseFrame } from "@/components/collections/collection-browse-provider";
import { CollectionShopHeader } from "@/components/collections/collection-header";
import { CollectionFiltersSkeleton } from "@/components/collections/filters";
import { PublishedCollectionFilters } from "@/components/collections/filters-client";
import { BrowseFallback, BrowseToolbar } from "@/components/collections/toolbar";
import { BreadcrumbSchema } from "@/components/schema/breadcrumb-schema";
import { CollectionSchema } from "@/components/schema/collection-schema";
import { Container } from "@/components/ui/container";
import { Page } from "@/components/ui/page";
import { Sections } from "@/components/ui/sections";
import { Skeleton } from "@/components/ui/skeleton";
import { COLLECTION_BUYING_COPY } from "@/lib/collections";
import type { Collection, SortValue } from "@/lib/collections/types";

interface CollectionLayoutProps {
  children: ReactNode;
  collection: Collection;
  handle: string;
  productCount?: number;
  sortExclude?: SortValue[];
}

// The static and refine routes share this layout, so the header, toolbar, and filter sheet stay mounted when a filter switches between them.
export function CollectionLayout({
  children,
  collection,
  handle,
  productCount,
  sortExclude,
}: CollectionLayoutProps) {
  return (
    <>
      {collection.id ? (
        <CollectionViewedTracker collection={{ handle: collection.handle, id: collection.id }} />
      ) : null}
      <Page className="gap-0 bg-white pt-0 md:pt-0">
        <Container className="pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-24">
          <Sections className="gap-8 sm:gap-10">
            <CollectionHeader
              collection={collection}
              handle={handle}
              homeLabel="Home"
              productCount={productCount}
            />
            <CollectionBrowseFrame handle={handle} path={`/collections/${handle}`}>
              <BrowseToolbar
                filters={<PublishedCollectionFilters fallback={<CollectionFiltersSkeleton />} />}
                sortExclude={sortExclude}
              />
              {children}
            </CollectionBrowseFrame>
            <CollectionGuide handle={handle} />
          </Sections>
        </Container>
      </Page>
    </>
  );
}

interface CollectionBrowseBoundaryProps {
  children: ReactNode;
}

// Wraps every collection page's results; the first filter from the default view shows this grid skeleton while the refine route loads, and later changes keep the current grid.
export function CollectionBrowseBoundary({ children }: CollectionBrowseBoundaryProps) {
  return <Suspense fallback={<BrowseResultsFallback />}>{children}</Suspense>;
}

// The static default view otherwise renders from the client cache for any search string; reading search params makes the router ask the server, which proxy.ts rewrites to the refine route.
export function SearchParamsProbe({ searchParams }: { searchParams: Promise<unknown> }) {
  return (
    <Suspense fallback={null}>
      <SearchParamsRead searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchParamsRead({ searchParams }: { searchParams: Promise<unknown> }) {
  await searchParams;
  return null;
}

export function CollectionDetailSkeleton() {
  return (
    <Page aria-busy="true" className="pt-12 sm:pt-16 lg:pt-24">
      <Container>
        <Sections className="gap-5">
          <div className="grid justify-items-center gap-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-64 md:h-12 md:w-80" />
            <Skeleton className="h-4 w-full max-w-xl" />
          </div>
          <BrowseFallback />
        </Sections>
      </Container>
    </Page>
  );
}

function CollectionHeader({
  collection,
  handle,
  homeLabel,
  productCount,
}: {
  collection: Collection;
  handle: string;
  homeLabel: string;
  productCount?: number;
}) {
  const { title, description, updatedAt } = collection;

  const breadcrumbItems = [
    { name: homeLabel, path: "/" },
    { name: title, path: `/collections/${handle}` },
  ];

  return (
    <>
      <BreadcrumbSchema items={breadcrumbItems} />
      <CollectionSchema collection={{ handle, title, description, updatedAt }} />
      <CollectionShopHeader
        count={productCount}
        subtitle={COLLECTION_BUYING_COPY[handle]}
        title={title}
      />
    </>
  );
}
