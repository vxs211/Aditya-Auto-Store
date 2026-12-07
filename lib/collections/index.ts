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

export const COLLECTION_BUYING_COPY: Readonly<Partial<Record<string, string>>> = {
  "access-125-old-model-accessories":
    "Shopping for the older Suzuki Access 125 BS6? Check the model year and match the listing's fitment notes to your scooter before ordering. If you aren't sure which version you ride, send us the model year and a photo of the area where the part will fit.",
  "activa-125-next-gen-2025":
    "Check that your scooter is the Activa 125 Next Gen 2025 before choosing a guard or kit. Compare the attachment points in the listing photos with your scooter, and check which pieces the kit includes before ordering a bumper separately.",
  "activa-3g-4g-5g":
    "Start with your Activa generation when choosing from this collection. Some listings name several generations, while others name one. Check the product title and fitment notes, especially when choosing a mat that needs to match the floorboard.",
  "activa-6g":
    "Choose a passenger footrest, floor mat or guard for your Honda Activa 6G. If you need several pieces, compare the accessories kit with your list before adding individual parts. Confirm Activa 6G fitment on each listing, especially when it names more than one version.",
  "bajaj-chetak-accessories":
    "Find your Chetak model number before choosing a collection. Start with the C2501 collection if that matches your paperwork, or check the Chetak EV listings for the model you ride. Use the individual listing to confirm fitment.",
  "bajaj-chetak-c2501-accessories":
    "Confirm the C2501 model number on your Chetak before ordering. If you're replacing a guard, identify whether it covers the front, sides or rear. Compare the individual listing with the C2501 kit contents if you're replacing several pieces.",
  "bajaj-chetak-ev-accessories":
    "Use the model number on your Chetak paperwork to narrow the listings. For a replacement guard, check which part of the body it covers and where it attaches. Send us your model number and a photo if the listing leaves fitment unclear.",
  "burgman-bull-accessories":
    "Check that the product listing names the Burgman Bull version you ride. If you are replacing an accessory, take a photo of its attachment points before ordering so you can compare them with the new part.",
  "burgman-street-accessories":
    "Match the listing to your Burgman Street version before selecting a finish. If you're replacing a guard, compare the mounting area and the shape of the body panel with the listing photos. Ask about fitting hardware if the listing doesn't specify it.",
  "chetak-black-accessories":
    "Choose the black finish after confirming your Chetak model number in the listing. If you want matching front and rear pieces, check the fitment and finish on both listings before ordering them together.",
  "chetak-c2501-black-accessories":
    "For a black accessory for the Chetak C2501, confirm both the model number and finish on the product page. If you're replacing only one piece, check whether the accessory is sold individually or as part of a set.",
  "honda-shine-leg-guard":
    "Check the exact Honda Shine model and year against the leg guard listing. If your paperwork says Shine SP, look for that name specifically. Send us a photo of the mounting area if you're replacing an existing guard and the brackets look different.",
  "honda-unicorn-leg-guard":
    "Choose a leg guard by your Honda Unicorn model year and the mounting points shown in the listing. When replacing a damaged guard, ask your mechanic to check the mounting area before fitting the replacement.",
  "leg-guard-honda-shine-sp":
    "Check that the listing names your Honda Shine SP and compare the bracket locations with your bike. If you're unsure what hardware you need, send us the model year and a photo of the mounting area before ordering.",
  "suzuki-accessories":
    "Choose Access, Avenis or Burgman by the name on your scooter, then check the version in the model list. If you ride an Access 125, match its model year to the collection before choosing a mat or guard.",
  "suzuki-access-accessories":
    "Start with your Access 125 model year and version. If you're choosing a mat, match the floorboard shape to the listing photos. For a guard, compare the attachment points and check any model year listed on the product page.",
  "tvs-accessories":
    "Choose your TVS model first. If you ride a Jupiter, check whether it is the 113 Next Gen or the 125 before browsing. If you ride an iQube, confirm its version on the individual listing before ordering.",
  "tvs-iqube-accessories":
    "Confirm the TVS iQube version on your paperwork before choosing an accessory. If a guard listing does not name your version, share the model year and a photo of the fitment area so we can check it before you order.",
  "tvs-jupiter-113-next-gen-accessories":
    "Look for Jupiter 113 Next Gen on the product listing. If you need several guards, compare the kit contents with the individual pieces you want. If you only need a replacement, match the guard's location and mounting points first.",
  "tvs-jupiter-125-accessories":
    "Look for TVS Jupiter 125 on the listing before choosing a floor mat or other accessory. For a mat, compare the listing photos with your floorboard shape. If a listing calls out another Jupiter version, check fitment with us before ordering.",
  "yamaha-accessories":
    "Start with your Yamaha model and year. If you ride a Fascino, choose the collection that matches your generation and confirm fitment on the product page before ordering a replacement part.",
  "yamaha-fascino-bs6-accessories":
    "Check your Fascino BS6 version before choosing a bumper or other accessory. Compare the mounting area with the product photos and ask us about fitment if your scooter is listed under a different Fascino generation.",
  "yamaha-new-fascino-2026-accessories":
    "Use the full New Fascino model name and year to check the listing. If you have an older Fascino accessory and want to reuse it, compare where it attaches and ask us to confirm fitment first.",
};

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
