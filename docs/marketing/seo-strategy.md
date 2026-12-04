# SEO strategy and progress

Last reviewed: 2026-12-04. Owner: storefront SEO. This is the working record for future SEO work; the older `seo-audit.md` is historical and its recommendations require rechecking against current code and project rules.

## Maintenance

After a substantial SEO, content, indexing, domain, or performance update, update this file in the same change. Record the date, what changed, verification and environment, outstanding work, and any deployment dependency. Keep current priorities accurate; do not call a change live until verified on production. Do not record credentials or claim ranking improvements without measured evidence.

## Goal and scope

Help shoppers discover relevant scooter accessories, model collections, and useful guides through organic search. Prioritize crawlability, accurate product and collection information, useful content, and measured performance. Preserve the current visual design; content edits are acceptable. Flag any proposed visual changes separately.

## Current state

- **Indexing follow-up 2026-12-04:** Search Console now reports sitemap index Success with 177 discovered pages. Submitted `sitemap/products-1.xml` separately; Success with 80 discovered URLs. Activa 6G Footrest moved from unknown to discovered, currently not indexed; its indexing request was accepted and queued. Discovery and a queued request do not guarantee indexing. Homepage and Activa 6G collection were previously confirmed indexed.
- **Production recheck 2026-12-04:** homepage, sampled product and collection now self-canonical to the www custom domain; robots and sitemap index use it. The Vercel homepage remains accessible and declares the custom domain canonical. Search Console reports the homepage indexed, last crawled 3 Dec with the old Vercel declared canonical but Google selected the inspected custom URL; one sampled product is unknown to Google. Page indexing and search-performance reports were processing. Submitted sitemap index successfully; Search Console showed Success and 0 discovered pages immediately afterwards. Its six live shards contained 177 URL entries; processing and indexing are not confirmed.
- **Search Console follow-up 2026-12-04:** Activa 6G collection is indexed with one valid breadcrumb item; the last crawl still saw the former Vercel canonical but Google selected the inspected custom-domain URL. Sitemap index still reports success and zero discovered pages; recheck after processing.
- **Homepage PageSpeed lab 2026-12-04:** mobile SEO 100, performance 55, LCP 4.8 s, CLS 0.824; desktop SEO 100, performance 69, LCP 1.2 s, CLS 0.873. Single simulated runs, not field data or a site-wide score. Search Console reports insufficient real-user Core Web Vitals data. Desktop diagnostic identifies the shop-by-brand section as the shifted element; investigate cause without changing the visual design or animations.
- **Production issue observed 2026-12-04:** the homepage, one product, one collection, and one guide on the custom domain declared the Vercel domain canonical. The sitemap and robots sitemap reference also used that domain. The Vercel homepage was accessible. Google indexing impact is unmeasured.
- **Local, not live-verified:** existing workspace changes set the production default site URL to the custom domain. An environment override can still take precedence. Check production configuration and deploy before validating canonicals, sitemap, robots, and schema URLs.
- **Local, not live-verified:** products with empty Shopify SEO and product descriptions receive a generic metadata fallback. Replace generic snippets with accurate product-specific Shopify SEO descriptions where useful.
- **Not configured or verified:** redirect from the public Vercel domain to the custom domain. Preserve paths and preview deployments when designing it.
- **Device sampling:** homepage document width had no horizontal overflow at 390, 768, and 1366 pixels. This is not an all-page visual, accessibility, or performance audit.
- **Local review 2026-12-04:** homepage and Activa 6G collection rendered using the development server. The collection has a generic metadata fallback, product links and breadcrumbs. Some Activa 6G matting cards have image alt text naming Activa 125; verify the actual image and compatibility before correcting Shopify alt text. Product cards label reviews as samples; replace only with verified reviews or remove them as a separate visible-content decision.
- **Guide dates:** publication dates are generated from guide order, so adding a guide shifts existing dates. Replace with verified, stable per-guide dates; the date is visible on guide cards and pages, although the layout need not change.
- **Local sitemap crawl 2026-12-04:** 179 listed URLs checked for HTTP status, titles and descriptions. Two legacy URLs redirected; local sitemap code now excludes them. No missing titles or descriptions and no duplicate titles were detected; one description occurred twice. This was not a rendered full-link crawl.
- **Guide pricing:** removed the outdated Activa 6G kit price and related fixed comparisons from three guide passages. Other hard-coded guide prices remain and need review against Shopify; avoid replacing them with another fixed price that can go stale.
- **Local guide links:** 65 distinct guide links returned HTTP 200 on 2026-12-04; this does not rule out soft 404s or verify product fitment.
- **Product structured data:** Google advises against using AggregateOffer for variants, but the product schema currently does so. A default-variant offer was checked locally but not retained because selected variants can display a different price; implement and verify variant-specific offers before changing it. Google Rich Results Test remains outstanding: https://developers.google.com/search/docs/appearance/structured-data/product-snippet.
- **Variant schema experiment 2026-12-04:** a server-selected Offer matched direct visits for two variants, but stayed stale after client-side option changes. Reverted the experiment; a correct fix must also update markup after client navigation.
- **Homepage layout shift:** removed the empty Suspense boundary around the synchronous hero locally to preserve the hero's initial geometry. Local rendering checked; production Lighthouse comparison remains outstanding and animations were not changed.
- **Checks:** targeted lint and typecheck passed. A production build did not complete during the local check and was stopped; the cause and production performance effect remain unverified.
- **Business identity:** the old demo .com site remains accessible and uses the same brand, but control and intended migration have not been established. Business Profile and storefront telephone numbers differ; verify the preferred numbers before modifying either.
- **No defensible site-wide score yet:** full crawl, Search Console, field Core Web Vitals, Lighthouse, indexing, and backlinks have not been measured.

## Priorities

1. Verify the intended production URL setting, deploy existing changes, and inspect rendered canonical, sitemap, robots, and structured-data URLs across representative page types. Confirm redirects and preview behavior before changing domain routing.
2. Crawl all sitemap and internally linked URLs. Record URL counts, status codes, missing or duplicate titles and descriptions, canonicals, indexability, broken links, sitemap omissions, and exceptions. Separate utility pages from indexable pages.
3. Improve unique product and collection SEO titles and descriptions using verified Shopify content and fitment facts. Review the homepage search title and guide content for search intent. Avoid fabricated claims and reviews.
4. Guide schema omits modified dates until genuine update dates are maintained. Add them only when a reliable source is available.
5. Validate representative rendered Product, Breadcrumb, Organization, and Article structured data with the appropriate validators. Add only supported, truthful properties.
6. Measure mobile and desktop Lighthouse and available field Core Web Vitals on representative homepage, collection, product, and guide URLs. Test tablet layouts separately. Record devices, dates, metrics, and limitations before choosing fixes.
7. Use Search Console to assess indexing, sitemap submission, search queries, impressions, clicks, and pages with opportunities. Establish baselines before reporting outcomes.

## Design impact

- Metadata, canonical and schema corrections, redirects, sitemap checks, image alt text, and crawl fixes can generally preserve the visible design.
- Product and collection descriptions, guide copy, link text and destinations, and publication dates can change visible content without requiring a layout redesign. Validate product facts in Shopify first.
- Adding visible links or replacing sample reviews changes what shoppers see; assess separately before making those changes. Performance fixes require measurement and visual regression checks.

## Change log

| Date | Change or observation | Verification | Remaining work |
| --- | --- | --- | --- |
| 2026-12-04 | Added local fallback for empty product metadata; existing local domain default changed to custom domain. | Typecheck passed; lint reported existing warnings and formatting issues elsewhere. Live audit sampled four pages. | Deploy and verify; confirm production environment override and redirects. |
| 2026-12-04 | Improved homepage search title and removed unsupported guide modification dates. | Typecheck and lint on the changed page files passed; production verification pending. | Maintain genuine guide update dates if available. |
| 2026-12-04 | Removed outdated Activa 6G guide price comparisons and excluded redirecting legacy URLs from sitemap shards. | Local crawl checked 179 sitemap URLs and 65 guide links; typecheck and sitemap lint passed. | Review remaining fixed guide prices, soft 404s, and rendered metadata. |
