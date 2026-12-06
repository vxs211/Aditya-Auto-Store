# Product facts and structured data audit

Date: 2026-12-04. Scope: product facts, fitment and product structured data. No product, UI, Shopify or deployment changes were made in this pass.

## Observations

- The live Activa 6G footrest page lists Without Step, Single Step and Double Step, all sold out at the time checked. The default displayed ₹899; selecting Double Step displayed ₹1,099 and changed the URL. The Product JSON-LD remained an AggregateOffer with ₹899–₹1,099 and three offers. This is a product-level range, not an individual variant's Offer. Google's product snippet guidance says not to use AggregateOffer for a set of variants: https://developers.google.com/search/docs/appearance/structured-data/product-snippet.
- The product schema component uses price equality, not variant count, to choose an Offer. For multiple variants at one price it uses product-level `availableForSale`; if availability differs, that value can misrepresent a selected variant. This is a source-level risk, not a live mixed-stock case verified here.
- The product schema also emits a three-day return policy on every single-price product. The published return policy lists exceptions, including old-model accessories. Confirm the merchant's current policy and item eligibility before asserting a universal product-level return policy.
- The product detail transform receives a sparse set of adjacent variants on the normal PDP; complete variants are only requested by a separate operation. Do not build a complete ProductGroup from the sparse set or invent missing price, availability, SKU or compatibility data.
- The Activa 6G collection visibly lists a bumper for both Activa 6G and Activa 125. It does not establish every compatible model year. Some matting images in that collection have Activa 125 alt text; merchant confirmation is needed before changing either the image or fitment.

## Restricted fix and verification path

The current Product JSON-LD is assembled in `components/product-detail/schema.tsx`, invoked by `components/product-detail/product-detail-section.tsx`. Both are protected UI component files in this pass. The fix is therefore not safely attachable from an isolated server module without changing a protected file. Do not change general Shopify prices, availability or variant selection to manipulate schema.

When the design-file restriction is lifted, evaluate Google's single-page ProductGroup approach with complete Shopify variant data and per-variant URLs, prices and availability. Google documents an example where the complete variant markup remains static as the selection changes: https://developers.google.com/search/docs/appearance/structured-data/product-variants. Preserve cache boundaries and product selection behavior. Validate a single-variant product, a multi-price product, a same-price mixed-stock product and a product with incomplete or paginated variants, including direct variant URLs and client navigation. Compare rendered offers with Shopify and visible prices, then use Google Rich Results Test and Schema Markup Validator. Verify policy eligibility with the merchant before adding return properties.

## Earlier work excluded from this pass

The existing customer-facing diffs must not be included in a deployment for this pass: `app/faq/page.tsx`, `components/collections/fitment.tsx`, `components/home/sections.tsx`, `components/product-detail/product-accordions.tsx`, `lib/guides/index.ts`, `lib/guides/models.ts`, and `lib/guides/more.ts`. They were left intact. Other pre-existing changes, including the guide page, discovery routes and shared strategy, belong to their respective owners and also require independent review; do not stage or deploy the shared worktree wholesale.

## Validation limits

Google's Rich Results Test crawled the live footrest successfully on 4 December and detected one valid product snippet, one breadcrumb, one local business and one organization item. The product has two non-critical warnings: missing optional review and aggregateRating. Do not add sample reviews as real data. The test's valid result does not establish compliance with the separate guidance on AggregateOffer for variants. Schema Markup Validator was not run. No merchant-confirmed fitment matrix, stock history or policy eligibility data was available. No live product facts were changed.
