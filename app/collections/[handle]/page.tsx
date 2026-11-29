import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { CollectionResults } from "@/components/collections/browse";
import {
  CollectionBrowseBoundary,
  SearchParamsProbe,
} from "@/components/collections/collection-page";
import { getCollectionMetadata, getCollectionResults } from "@/lib/collections/server";
import { PLACEHOLDER_HANDLE } from "@/lib/static-params";

export async function generateMetadata({
  params,
}: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await params;
  if (handle === PLACEHOLDER_HANDLE) notFound();
  return getCollectionMetadata(handle);
}

// Metadata reads the URL handle; this marker lets Next prefetch the rest of the page without blocking on it.
async function MetadataMarker() {
  await connection();
  return null;
}

export default function CollectionPage({
  params,
  searchParams,
}: PageProps<"/collections/[handle]">) {
  return (
    <CollectionBrowseBoundary>
      <Suspense>
        <MetadataMarker />
      </Suspense>
      <DefaultCollectionResults params={params} searchParams={searchParams} />
    </CollectionBrowseBoundary>
  );
}

async function DefaultCollectionResults({
  params,
  searchParams,
}: PageProps<"/collections/[handle]">) {
  const { handle } = await params;
  return (
    <>
      <CollectionResults results={getCollectionResults({ handle })} />
      <SearchParamsProbe searchParams={searchParams} />
    </>
  );
}
