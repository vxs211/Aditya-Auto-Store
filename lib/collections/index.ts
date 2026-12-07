import {
  type CollectionState,
  getSortByValue,
  parseCollectionParams,
  type ProductFilter,
  serializeCollectionParams,
} from "@shopify/hydrogen";

import type { BrowseState, Collection, SortValue } from "@/lib/collections/types";
import { shopConfig } from "@/lib/config";
import { summarizeText } from "@/lib/content";

export const PRODUCTS_PER_PAGE = 40;

export function describeCollection(collection: Collection): string {
  return (
    summarizeText(collection.seo.description) ||
    summarizeText(collection.description) ||
    `Shop ${collection.title} accessories made to fit your scooter at ${shopConfig.site.name}: browse products, compare prices, and check availability.`
  );
}

// Shopify `sort_by` values; "manual" means the collection's own order.
export const SORT_VALUES = [
  "manual",
  "best-selling",
  "title-ascending",
  "title-descending",
  "price-ascending",
  "price-descending",
  "created-ascending",
  "created-descending",
] as const;

// Storefront `search` only sorts by RELEVANCE and PRICE.
export const SEARCH_SORT_EXCLUDE: SortValue[] = [
  "best-selling",
  "created-ascending",
  "created-descending",
  "title-ascending",
  "title-descending",
];

export function getBrowseSort(
  state: Pick<CollectionState, "reverse" | "sortKey">,
): string | undefined {
  return state.sortKey ? getSortByValue(state.sortKey, state.reverse) : undefined;
}

export function resolveBrowseParams(search: string | URLSearchParams): BrowseState {
  const state = parseCollectionParams(
    typeof search === "string" ? new URLSearchParams(search) : search,
  );
  return {
    dataSearch: serializeCollectionParams(state).toString(),
    filters: state.filters,
    sort: getBrowseSort(state),
  };
}

const COLLECTION_PATH = /^\/collections\/([^/]+)\/?$/;
const REFINED_COLLECTION_PATH = /^\/collections\/[^/]+\/refine\/?$/;

// The default view never reads search params so its products stay in the static shell and prefetches; filtered and sorted views render from the request-time `refine` route.
export function getRefinedCollectionPath(pathname: string, search: string): string | null {
  const handle = COLLECTION_PATH.exec(pathname)?.[1];
  return handle && resolveBrowseParams(search).dataSearch ? `/collections/${handle}/refine` : null;
}

export function isRefinedCollectionPath(pathname: string): boolean {
  return REFINED_COLLECTION_PATH.test(pathname);
}

export function getBrowseSearch(
  state: Pick<CollectionState, "filters" | "reverse" | "sortKey">,
): string {
  return serializeCollectionParams(state).toString();
}

export function parseFilterInput(input: string): ProductFilter | undefined {
  try {
    return JSON.parse(input) as ProductFilter;
  } catch {
    return undefined;
  }
}

// Collection titles carry suffixes like "Scooter Accessories"; menus and tiles show the brand alone.
// Some titles are typed in capitals (HONDA); those become Honda, and short acronyms such as TVS stay as they are.
export function brandDisplayName(title: string): string {
  const name =
    title
      .replace(/\s*(bike and scooter|two wheeler[a-z]*|scooter|bike)?\s*accessories$/i, "")
      .trim() || title;
  if (name !== name.toUpperCase()) return name;
  return name
    .split(" ")
    .map((word) => (word.length <= 3 ? word : `${word.charAt(0)}${word.slice(1).toLowerCase()}`))
    .join(" ");
}

// Model collections that are not offered as a vehicle choice in the nav menu or the shopping assistant.
export const HIDDEN_MODEL_HANDLES = new Set([
  "chetak-black-accessories",
  "chetak-c2501-black-accessories",
  "leg-guard-honda-shine-sp",
  "honda-shine-leg-guard",
  "honda-unicorn-leg-guard",
  "access-125-old-model-accessories",
  "burgman-bull-accessories",
  "yamaha-new-fascino-2026-accessories",
]);

// Old model collections; /return-policy says their accessories cannot be returned, only replaced if defective or damaged in transit.
export const OLD_MODEL_COLLECTION_HANDLES = new Set(["access-125-old-model-accessories"]);

// Capitalised Shopify titles (HONDA SHINE SP) read as Honda Shine SP; model codes and short acronyms stay as typed.
function softenCapitals(name: string): string {
  if (name !== name.toUpperCase()) return name;
  return name
    .split(" ")
    .map((word) =>
      /\d/.test(word) || word.length <= 2 || word === "TVS"
        ? word
        : `${word.charAt(0)}${word.slice(1).toLowerCase()}`,
    )
    .join(" ");
}

// Shopify collection titles are bare model names ("TVS", "Activa 6G"); a search title says what the page sells.
// An SEO title set in Shopify wins.
export function collectionSearchTitle(collection: Collection): string {
  if (collection.seo.title !== collection.title) return collection.seo.title;
  const name = softenCapitals(modelDisplayName(collection.title, collection.handle));
  return /leg guard|best sellers|home page/i.test(name) ? name : `${name} Accessories`;
}

export function modelDisplayName(title: string, handle: string): string {
  if (handle === "bajaj-chetak-c2501-accessories") return "Bajaj Chetak C25 Series";
  if (handle === "bajaj-chetak-ev-accessories") return "Bajaj Chetak C35 Series";
  return title.replace(/\s*accessories$/i, "").trim() || title;
}
