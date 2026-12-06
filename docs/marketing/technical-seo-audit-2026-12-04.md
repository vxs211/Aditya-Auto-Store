# Technical SEO and search audit — 4 December 2026

## Scope and restrictions

Core indexing, canonical domains, sitemaps, robots, redirects and server-side storefront search. Preserve design, UI and animations. Do not deploy as part of this audit. Other audit work owns product data and machine-only discovery.

## Evidence and status

- The source generates a sitemap index containing a static sitemap and Shopify resource shards. The source excludes `/pages/contact`, `/blogs/news` and `/blogs/news/*` from Shopify sitemap shards. This is a source review, not a live crawl.
- `robots.ts` permits general crawling, disallows cart, account, login, search, API and some filtered/sorted collection URLs, and points to the configured sitemap. Verify the deployed response and Google Search Console before drawing conclusions about indexing.
- The production default site URL is `https://www.adityaautoaccessories.in`, but `NEXT_PUBLIC_SITE_URL` can override it. Verify the actual production setting, canonical tags and apex-to-www redirect together; source alone cannot establish their deployed values or behavior.
- Previous Search Console observations in this conversation reported 177 discovered URLs, an indexed homepage and Activa 6G collection, and an Activa 6G footrest discovered but not indexed; an indexing request was accepted. These are historical observations, not a current Search Console check, and requesting indexing does not guarantee inclusion.
- Predictive search uses Shopify's handler with `unavailableProducts: SHOW` and a limit of three. Previous checks reported irrelevant model results for compound queries. No verified complete product-to-model mapping was available in this audit, so filtering by guessed compatibility could hide valid products. Reproduce with live Shopify data and verify fitment before changing relevance logic; check several compatible and incompatible models and search terms.

## Blocked verification and next actions

1. Reopen the correct Search Console property and inspect the homepage, Activa 6G collection and footrest; record indexed status, selected canonical, last crawl, sitemap processing and exclusion reasons.
2. Crawl every deployed sitemap URL and check HTTP status, redirect chains, canonicals, robots/noindex, broken internal links and duplicate or missing metadata. Verify apex, www and deployment domains separately.
3. Run real mobile and desktop performance and device checks, preserving existing design and animations. A responsive viewport alone is not a device performance measurement.
4. Validate structured data with Google's tools against representative live products, including variants, prices and availability. Follow up on the previously noted variant-offer issue using Shopify facts.
5. Reproduce predictive-search relevance using actual catalog data. Agree a reliable Shopify-owned fitment source before enforcing model compatibility.

The public domain was inaccessible through the audit tool in this session. Local `pnpm dev` failed with `listen EPERM` on port 3100, and local browser access was unavailable. An earlier request for elevated network access was rejected by automatic approval review due to a usage limit. No current live crawl, Search Console inspection, device test or search validation was completed, and no code fix or deployment was made in this pass.
