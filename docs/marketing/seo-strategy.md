# SEO strategy and progress

Last reviewed: 2026-12-04. Owner: storefront SEO. This is the working record for future SEO work; the older `seo-audit.md` is historical and its recommendations require rechecking against current code and project rules.

## Maintenance

After a substantial SEO, content, indexing, domain, or performance update, update this file in the same change. Record the date, what changed, verification and environment, outstanding work, and any deployment dependency. Keep current priorities accurate; do not call a change live until verified on production. Do not record credentials or claim ranking improvements without measured evidence.

## Goal and scope

Help shoppers discover relevant scooter accessories, model collections, and useful guides through organic search. Prioritize crawlability, accurate product and collection information, useful content, and measured performance. Preserve the current visual design; content edits are acceptable. Flag any proposed visual changes separately.

## Current state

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
