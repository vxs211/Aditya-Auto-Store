# SEO Audit (code-level) - Aditya Auto Accessories

Date: 2026-11-30. Scope: source only (no live crawl, no GSC, no rendered-DOM schema test). Stack: Next.js (cacheComponents) + Shopify Storefront. Context: `.agents/product-marketing.md`.
Verdict: foundation is strong (canonicals, JSON-LD, sharded sitemap, llms.txt, noindex on utility pages). Gaps are in rich-result completeness, thin collection/brand metadata, image delivery, and entity (local business) signals.

## What is already good
- Canonicals via `buildAlternates` on all main routes (`lib/seo/index.ts:46`), cursor param stripped, trailing slash normalised.
- Sitemap index + shards + lastmod for Shopify resources (`app/sitemap.xml/route.ts`, `app/sitemap/[shard]/route.ts:51`); robots references it (`app/robots.ts:27`).
- noindex on search, cart, account (`app/search/page.tsx:53`, `app/cart/page.tsx:10`, `app/account/(authenticated)/layout.tsx:19`); `.md` representations send `X-Robots-Tag: noindex` + canonical Link (`lib/markdown/representation/index.ts:124`).
- JSON-LD: Organization, WebSite+SearchAction, Product, BreadcrumbList, CollectionPage, FAQPage, Article; safe escaping (`lib/seo/json-ld.ts`).
- `llms.txt` with collections, policies, UCP/MCP (`app/llms.txt/route.ts`). `html lang="en-IN"` (`app/layout.tsx:67`).

## P0 - fix first

1. **Production site URL can fall back to localhost.** `lib/config/index.ts:4-9`. `.env*` only has `# NEXT_PUBLIC_SITE_URL=...` commented. If unset and not on Vercel production, canonicals, sitemap, schema all point to `http://localhost:3100`. Fix: set `NEXT_PUBLIC_SITE_URL` to the real domain in Vercel (Production + Preview), and fail the build if it is localhost in production.
2. **Collection and brand/model pages have thin, generic metadata.** `lib/collections/server.ts:217-236`: title = `collection.seo.title`, description from `describeCollection`; fallback is "Browse collection products." `app/collections/page.tsx:17`: description "Browse products by collection." These are the money pages (brand > model, e.g. "Honda Activa crash guard"). Fix: write per-model titles/descriptions in Shopify collection SEO fields, or template them: `{Model} Crash Guard, Leg Guard, Footrest | Jindal 202 SD | Aditya Auto`; add 100-150 words of unique intro copy per model page.
3. **Product JSON-LD is minimal; merchant-listing eligibility at risk.** `components/product-detail/schema.tsx:36-66`. Missing: `aggregateRating`/`review` (you have Google reviews, see `components/home/google-reviews.tsx`), `hasMerchantReturnPolicy`, `shippingDetails`, `itemCondition`, `priceValidUntil`, `mpn`/`gtin`, `seller`, `material` (Stainless steel 202 SD), `color`. Also `description` is raw plain text with no length cap, and `sku` emitted only when 1 variant (`:65`). Fix: add the above (only claims you can substantiate; no rust-proof wording), emit per-variant `Offer`s via `hasVariant`/`ProductGroup` for multi-variant products. Verify in Rich Results Test (rendered DOM).
4. **Image delivery config hurts LCP on mobile.** `next.config.ts:11-12`: `deviceSizes: [1320, 1920]`, `imageSizes: []` means a phone gets a >=1320px image wherever `sizes="100vw"` is used (very common: `components/product-detail/product-media.tsx:78`, `components/home/sections.tsx:66,126,451,502`, `components/footer/index.tsx:69,119`). Fix: restore a realistic ladder (e.g. `[360, 640, 828, 1080, 1320, 1920]`, `imageSizes [64, 128, 256, 384]`) and tighten `sizes` (e.g. `(min-width:1024px) 50vw, 100vw`).

## P1 - high value

5. **Product images get empty alt.** `lib/shopify/transforms/product/index.ts:31` (`altText: image.altText ?? ""`). Collection/blog transforms fall back to title (`transforms/collection/index.ts:13`, `blogs/index.ts:14`) but products do not. Fix: fall back to `"{title} - {vendor/model}"`; affects `components/product-card/product-card.tsx:38`, `components/product-detail/sticky-buy-bar.tsx:51`, `components/nav/search-modal.tsx:337`, and OG image alt (`app/products/[handle]/page.tsx:40`).
6. **Product breadcrumb is Home > Product only.** `components/product-detail/product-detail-section.tsx:109-114`. No brand/model collection level, so no hierarchy signal and weak internal-link context. Fix: Home > Brand > Model > Product (data exists in fitment collections); same in visible `BreadcrumbRow`.
7. **Organization schema is basic and not local.** `components/schema/site-schema.tsx:8-17`. Own factory + address + phones exist in `lib/config/index.ts:40-49`. Fix: type `["Organization","AutomotivePartsStore"]` or LocalBusiness with `foundingDate: 2006`, structured `PostalAddress` (locality Ahmedabad, region Gujarat, postalCode), `areaServed: IN`, `contactPoint`, `openingHours`, `geo`; claim/verify Google Business Profile. Social `pinterest`/`x` are search URLs (`lib/config/index.ts:97-98`) and leak into `sameAs`; remove until real profiles exist.
7b. **Logo path**: `site-schema.tsx:13` uses `/icons/icon-512.png` (exists, but it is a PWA icon). Use the real brand logo (>=112px, ideally square/PNG on solid bg).
8. **Static sitemap lacks lastmod and omits `/collections/all`.** `app/sitemap/[shard]/route.ts:33-48`. Fix: add `/collections/all` and `/guides` lastmod from guide dates; confirm `/collections` index and shards do not list brand pages twice.
9. **Redirects are temporary.** `next.config.ts:29-33` all `permanent: false` (307). `/blogs/news/:slug` redirects to `/guides` (loses article-to-article mapping). Fix: set `permanent: true` for policies/blog moves; map blog slugs to `/guides/{slug}` where equivalent.
10. **Home page metadata.** `app/page.tsx:21-31`: title is good, but no `twitter` block (inherits only card), `openGraph.siteName`/`locale` absent at root (`app/layout.tsx:119-132`). H1 is `sr-only` generic (`components/home/sections.tsx:44`): "2 wheeler accessories made to fit your scooter". Fix: make a visible H1 with "scooter crash guards, leg guards, footrests" intent; add `siteName`, `locale: en_IN`; add Google Search Console/Bing verification via `metadata.verification`.

## P2 - polish

11. **Collection pages: pagination/filter handling.** `app/robots.ts:20-23` blocks `?sort=` and `?filter.` via robots (prevents canonical consolidation). Prefer `noindex,follow` + canonical to base for filter/sort URLs, or leave crawlable with canonical. `app/collections/[handle]/page.tsx` has no `rel=prev/next` (Google ignores) but check paginated URLs have a unique title suffix ("Page 2").
12. **`collections/[handle]/refine` routes**: confirm they carry `noindex` or canonical to parent (`app/collections/[handle]/refine/page.tsx:11`, `app/collections/all/refine/page.tsx:8`).
13. **Thin utility metadata.** `/collections` description (above), `app/search/page.tsx` fine (noindex). Titles use template `%s | Aditya Auto Accessories` (`app/layout.tsx:127`); home title ~59 chars OK. Check long product titles (+suffix) over 60 chars.
14. **Duplicate H1 risk.** Collection hero has two H1 branches (`components/collections/collection-hero.tsx:19,28`) and header (`collection-header.tsx:21`); ensure only one renders per page.
15. **Heavy global client JS.** `CursorFollower`, `SmoothScroll`, `PageMotion`, `AgentButton` mounted in root layout (`app/layout.tsx:99-111`); smooth-scroll libraries commonly hurt INP/CLS. Fix: load only on desktop/after idle; disable smooth scroll on touch.
16. **robots.txt.** Add `Disallow: /api/`, `/md/` (already noindex via header, but saves crawl), and explicit allow for AI/search bots if desired (`GPTBot`, `PerplexityBot`, `Google-Extended` policy decision). `app/robots.ts:11-24`.
17. **llms.txt** is agent-commerce focused, good. Add brand/fitment guide links (`/guides/*`) and one paragraph on what the store sells (footrests, guards, mats, seat covers; Jindal 202 SD; Ahmedabad since 2006). `app/llms.txt/route.ts:30-55`.
18. **Content/E-E-A-T** (from marketing context TBDs): no fitment guarantee/returns copy (TBD in product-marketing.md), no reviews on PDP. These block Product rich results and conversion. Owner input needed.
19. **Security/other**: no hreflang needed (single en-IN). `generator` metadata exposes store name only; fine.

## Not verified (needs live site / tools)
Rendered JSON-LD validity (Rich Results Test), actual canonical output, GSC coverage, CWV field data, whether `cacheComponents` streaming ships metadata in initial HTML for PDP (`app/products/[handle]/page.tsx:88`, Suspense fallback is a skeleton: confirm schema + H1 are in server HTML, not only post-stream), keyword research, backlinks.

## Top-10 action list
1. Set `NEXT_PUBLIC_SITE_URL` in Vercel and guard against localhost in prod (`lib/config/index.ts:4`).
2. Rewrite collection/brand/model SEO titles, descriptions, and add unique intro copy (`lib/collections/server.ts:217`).
3. Enrich Product JSON-LD: rating, return policy, shipping, material, variants (`components/product-detail/schema.tsx`).
4. Fix `images.deviceSizes/imageSizes` and tighten `sizes` attributes (`next.config.ts:11`).
5. Default product image alt text to title (`lib/shopify/transforms/product/index.ts:31`).
6. Product breadcrumbs: Home > Brand > Model > Product, in schema and UI.
7. Upgrade Organization to local business/AutomotivePartsStore with structured address; drop fake social `sameAs`.
8. Make redirects permanent and map blog slugs to `/guides/{slug}` (`next.config.ts:29`).
9. Visible, keyword-aligned home H1; add OG siteName/locale and search-engine verification tags.
10. Defer/disable cursor follower and smooth scroll on touch; verify PDP schema/H1 in initial server HTML; fix sitemap static lastmod and add `/collections/all`.
