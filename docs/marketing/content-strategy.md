# Content strategy: Aditya Auto Accessories (organic, 12 weeks)

Date: 2026-11-30. Goal: more online sales and more WhatsApp enquiries, organic only.
Inputs: `.agents/product-marketing.md`, `research/paragon-teardown.md`, graphify queries, `lib/guides/*`, `shopify-import/products.csv`.

## 0. Evidence rules

- Verified = read in the repo or the Paragon teardown. Everything else is marked **(assumption)**.
- No search-volume data exists. Volumes, difficulty and "who ranks" are **assumptions** until pulled from Google Search Console, Keyword Planner or Ahrefs. Section 8 lists what to measure first.
- No analytics baseline exists (product-marketing.md: "None tracked yet"). Set up GA4/GSC before week 1.
- Customer-language, fitment guarantee, return policy are **TBD** in product-marketing.md. Pieces that depend on them are flagged.

## 1. What already exists (verified via graphify and source)

| Asset | Where | Notes |
|---|---|---|
| Guides (the blog) | `/guides`, `/guides/[slug]`; `lib/guides/{index,models,more}.ts` | 20 posts: 7 model guides, 13 general. Article + FAQPage JSON-LD supported (`app/guides/[slug]/page.tsx`). Posts are code drafts, auto-dated 4 per month (`scheduledDate`, `lib/guides/index.ts`). |
| Shopify blog routes | `app/blogs/[blogHandle]/...`, `lib/blog/*` | Built but a second content surface. Guides is the live one. Do not split effort: pick `/guides` (**decision for owner**). |
| Collections as fitment tree | `/collections/[handle]`, `components/collections/fitment.tsx` | Brand pages = model pickers, model pages = product grids. Metafields `custom.seo_body`, `vehicle_brand`, `vehicle_models`, `banner_image`. **`seo_body` and banners are not set on any collection** (BRIEF.md). This is the biggest free SEO gap. |
| Catalog | `shopify-import/products.csv` | ~122 handles. Mats are 59 (matting: anti-skid, 7D, premium), seat covers 9, footrests 8, leg guards 7 (Honda motorcycles: CB Shine, SP 125, Hornet, Unicorn), crash guards 8, bumpers 4, fitting kits 8, ladies step ~15, parking cover, main stand. |
| Existing model guides | Activa (family), Activa 6G, Hero Pleasure, TVS Jupiter, Suzuki Avenis, Bajaj Chetak, Ola S1/Vida | Cover only 7 of ~44 models. |
| Existing general guides | fitment finder, install at home, do crash guards protect, price 2026, first accessories, local vs online, factory, combos, quality, footrests and leg guards, myths, monsoon, city riding | Awareness/consideration is partly covered. Gaps below. |
| Other | `/faq`, `/llms.txt`, `/md/*` Markdown, sitemap, WhatsApp number in `lib/config`, `docs/whatsapp/*` | AI-search surface already shipped. |

Gap summary: (1) collection pages have no SEO copy, (2) no mat, seat-cover or footrest buying guides although mats are 48% of the catalog, (3) model guides cover 7 of ~44 models, (4) no per-part hub pages, (5) no comparison or "vs" content, (6) no Hindi/Hinglish content **(assumption: a sizeable share of searchers type Hinglish)**.

## 2. Positioning for content (from product-marketing.md)

- Promise: "made to fit your scooter", own factory in Gujarat since 2006, Jindal 202 SD stainless, polished.
- Do not write: rust-proof, salt-spray results, military-grade, black or chrome guard claims.
- Information gain per piece (skill gate): real part names and prices from the catalog, fitting photos, factory facts, fitment-by-year tables. Competitors' generic posts lack model-by-year precision. Paragon runs 44 articles, ~1,200 words each, FAQ block, model-specific long-tail (teardown section 12). The edge is accuracy plus real photos, not volume.
- Conflict to resolve: `product-marketing.md` says "Gujarat"; guides copy says "Ahmedabad". Owner confirm one before publishing.

## 3. Pillars and topic clusters

Five pillars. Each pillar: one hub (collection or guide), spokes link up to hub and across to the product pages.

### Pillar A: Model fitment hubs (highest commercial intent)
Hub = the model collection page (add `seo_body`) + one model guide. Spokes = per-part posts for that model.
- Honda: Activa 3G/4G/5G, 6G, 125 Next Gen 2025, Dio, Grazia, Shine and SP 125 (leg guards)
- TVS: Jupiter 113/125, Ntorq, iQube, Ray ZR, Rizta
- Suzuki: Access 125, Avenis, Burgman Street
- Hero/Yamaha: Pleasure, Destini, Fascino, Ray
- Bajaj/EV: Chetak (2501/3501), Ola S1, Vida, Ampere
- Done already: Activa family, 6G, Pleasure, Jupiter, Avenis, Chetak, Ola/Vida. Next: Access 125, Ntorq, Dio, Burgman, Fascino, Destini, iQube, Rizta, Shine/SP 125.

### Pillar B: Protection parts (crash guard, leg guard, bumper)
- Hub: "Scooter crash guard: types, fit and how to choose" (new, replaces thin overlap with `do-crash-guards-really-protect...`, which becomes a spoke).
- Spokes: crash guard vs bumper vs rear guard; leg guard for Honda Shine/SP/Hornet/Unicorn; Activa 6G crash guard; install at home (exists); stainless vs mild steel (material claims limited to 202 SD, no rust-proof); monsoon (exists); do guards affect insurance or RTO **(assumption: common question; verify legal position before writing, do not state rules without a source)**.

### Pillar C: Comfort and floor (mats, footrests, ladies step)
Mats are 59 of 122 products, the deepest catalog and the likely volume driver.
- Hub: "Scooter floor mats: anti-skid vs premium vs 7D, how to choose".
- Spokes: per-model mat guides (Activa 6G, Jupiter, Access, Ntorq, Chetak, Burgman), mat colours, cleaning, footrest vs ladies step.
- Footrest hub: "Footrest for scooters: what fits, what it costs" (8 SKUs: Access, Activa 125, Activa 6G, Fascino, Chetak, iQube, Jupiter 113).

### Pillar D: Seat covers and styling
- Hub: "Scooter seat covers: material, fit and care" (9 SKUs: Activa, Activa 125, CB Shine, Shine 125, Fascino, Chetak).
- Spokes: per-model seat cover, waterproof claim only if tested **(TBD: owner)**, new-scooter starter kit (exists, extend).

### Pillar E: Trust and buying (decision stage)
Fitment check, "online vs local shop" (exists), factory story (exists), price guide (exists), returns/fitment guarantee (**TBD**), Google reviews proof, WhatsApp "send your model" flow.

## 4. Buyer-intent keywords

All volumes **(assumption)**: expect most model+part terms to be low volume (tens to low hundreds per month each in India) and collectively large. Validate before ranking order is final. Pattern list, not data.

| Stage | Pattern | Examples | Target page |
|---|---|---|---|
| Decision (transactional) | `[model] [part] price`, `buy [model] [part] online`, `[model] [part] with fitting` | activa 6g crash guard price, jupiter 125 floor mat buy online, chetak 2501 footrest | Product page, model collection, model guide |
| Decision | `[part] for [model]` | seat cover for activa 125, leg guard for honda shine sp 125 | Collection + part spoke |
| Decision | brand+local | scooter accessories ahmedabad / gujarat / manufacturer **(assumption, owner to confirm service areas)** | About/Contact, factory post |
| Consideration | `best [part] for [model]`, `[A] vs [B]`, `[part] types` | best seat cover for scooter, crash guard vs bumper, anti skid vs 7d mat | Pillar hubs |
| Consideration | brand comparison | paragon vs aditya? Do not publish brand-vs-brand without facts. See `competitors` skill rules on fair claims | Skip first 12 weeks |
| Awareness | `how to`, `is it worth`, `does X affect` | how to install crash guard, are crash guards worth it, how to clean scooter mat | Guides |
| Post-purchase | install, care | how to fit footrest activa | Product page FAQ, guides |
| Hinglish **(assumption)** | `scooter ke liye crash guard`, `activa ka guard price` | | Consider 2 Hinglish posts as experiment |

Use these query-forms for the title. Confirm with GSC "Queries" after 4 weeks and Google autocomplete/People Also Ask now (not run here: no web access in this task).

## 5. Priority scoring (skill weights: impact 40, fit 30, search 20, resources 10; 1-10; search scores are assumptions)

| Piece | Impact | Fit | Search* | Res. | Total |
|---|---|---|---|---|---|
| Collection `seo_body` for top 10 models (not a post) | 9 | 10 | 8 | 8 | 9.0 |
| Floor mat buying guide (hub) | 8 | 9 | 7 | 8 | 8.1 |
| Activa 6G crash guard post | 8 | 9 | 7 | 7 | 8.0 |
| Seat cover hub | 7 | 8 | 7 | 8 | 7.3 |
| Honda Shine/SP leg guard post | 8 | 8 | 6 | 7 | 7.5 |
| Footrest hub | 7 | 8 | 6 | 8 | 7.0 |
| Crash guard hub | 7 | 9 | 8 | 7 | 7.8 |
| Remaining model guides (Access, Ntorq, Dio, Burgman, iQube, Rizta...) | 7 | 9 | 7 | 7 | 7.6 |
| Hinglish test post | 5 | 7 | 6 | 7 | 6.0 |
(*assumption)

## 6. What to publish first

1. **Collection copy (week 1, before any new post).** Fill `custom.seo_body` for Activa 6G, Activa 125, Jupiter 125, Access 125, Ntorq, Chetak 2501, Burgman, Dio, Shine SP, and the 5 brand pages. Rendered by `ContentCard` in `components/collections/fitment.tsx`. 100-200 words each: model, which parts exist, one honest fitment note, WhatsApp CTA. Owner or Codex task, no code change (metafield edit in Shopify).
2. **Floor mat hub** and **crash guard hub** (the two biggest catalogs).
3. **Activa 6G crash guard** and **Honda Shine/SP 125 leg guard** (best-selling-looking family, leg guards have no coverage).
4. Seat cover hub, footrest hub.
5. Fill model-guide gaps in the order: Access 125, Ntorq, Dio, Burgman, Fascino, Destini, iQube, Rizta.

Refresh, not new: update the 7 existing model guides with an FAQ block and a fitment table by year (Article and FAQPage schema is already supported by `faqs` in `lib/guides/index.ts`).

## 7. Roadmap (page and post types)

| Type | Count in 12 wks | Notes |
|---|---|---|
| Collection SEO bodies | ~15 | Metafield, no deploy |
| Pillar hubs (guides) | 4 (mat, crash guard, seat cover, footrest) | 1,200-1,800 words, TOC, FAQ, links to every spoke |
| Model/part spokes (guides) | 12 | Model + part, real prices, links to product |
| Refresh of existing guides | 7 | Add FAQ, year tables, internal links |
| Trust pages | 2 | Fitment and returns page (needs owner policy), WhatsApp "how to order" |
| Experiment | 2 | Hinglish post; short vertical video repurposed from fitting photos |

Page structure per post (Paragon pattern, own copy): H1 with model+part, 5-6 H2, FAQ, 2-4 product links, one WhatsApp CTA with model prefilled, internal links to hub and sibling spokes.

Distribution (create once, distribute twice): each post becomes a Google Business Profile post, Instagram carousel (model fitment table), WhatsApp status/broadcast, YouTube Short of the fitting. Owned channel to build: WhatsApp broadcast list. Avoid copying Paragon's copy (teardown section 17).

## 8. Calendar mix: 60/30/10

~60% searchable (model/part), ~30% shareable-ish (factory, myths, fitting video, stats page), ~10% experiment. Two posts per week max (resource assumption; existing code auto-dates 4 posts a month, so there is a ready cadence).

| Wk | Publish | Type | Intent | Primary query pattern |
|---|---|---|---|---|
| 0 | Set up GA4, GSC, WhatsApp click event, sitemap submit | Setup | n/a | n/a |
| 1 | `seo_body` for 5 brand pages + top 5 models | Collection | Decision | `[model] accessories` |
| 1 | Floor mat hub | Hub | Consider | scooter floor mat types and price |
| 2 | Crash guard hub | Hub | Consider | scooter crash guard types |
| 2 | `seo_body` for next 5 models | Collection | Decision | |
| 3 | Activa 6G crash guard | Spoke | Decision | activa 6g crash guard price |
| 3 | Honda Shine/SP 125 leg guard | Spoke | Decision | shine sp 125 leg guard |
| 4 | Seat cover hub | Hub | Consider | scooter seat cover how to choose |
| 4 | Refresh 3 existing model guides (FAQ + year table) | Refresh | Decision | |
| 5 | Access 125 accessories guide | Model guide | Decision | access 125 accessories |
| 5 | Footrest hub | Hub | Consider | scooter footrest fits |
| 6 | Jupiter 125 floor mat | Spoke | Decision | jupiter 125 floor mat |
| 6 | Midpoint review: GSC queries, clicks, WhatsApp leads, reset order | Review | n/a | |
| 7 | Ntorq accessories guide | Model guide | Decision | ntorq accessories |
| 7 | "How to measure your scooter's year and model" video + post | Shareable | Awareness | find scooter model year |
| 8 | Dio / Burgman guide | Model guide | Decision | |
| 8 | Chetak 2501 footrest and mat | Spoke | Decision | chetak 2501 footrest |
| 9 | Fitment and returns page (needs owner policy) | Trust | Decision | **TBD** |
| 9 | Hinglish test post | Experiment | Awareness | **(assumption)** |
| 10 | Fascino / Destini guide | Model guide | Decision | |
| 10 | Seat cover for Activa 125 | Spoke | Decision | seat cover activa 125 |
| 11 | iQube / Rizta EV guide | Model guide | Decision | |
| 11 | Customer fitted photos post (real Google Reviews quotes) | Shareable | Trust | |
| 12 | Refresh 4 older guides, prune, 12-week review, plan next quarter | Review | n/a | |

## 9. Internal linking and WhatsApp CTA rules

- Every spoke links to its model collection and its product page. Hub links to every spoke. Model collection links back to its model guide.
- One WhatsApp CTA per post: "Send us your scooter name and year" (wa.me prefilled with the post title). Config number: `lib/config/index.ts` (`whatsapp`).
- Anchor text: model + part, not "click here".

## 10. Measurement (set up week 0)

- GSC: impressions and clicks per `/guides/*` and `/collections/*`. Baseline now.
- GA4: purchase, WhatsApp click (custom event), add-to-cart, guide-to-product click.
- KPIs by week 12 (targets are **assumptions**, replace after baseline): organic sessions to guides, WhatsApp clicks from guide pages, orders with first touch = organic.
- Keyword validation: pull 30 model+part queries from autocomplete/PAA, then check GSC after 4 weeks. Promote queries with impressions but no click (title/meta problem).

## 11. Risks and open questions for owner

1. `/guides` vs Shopify blog (`/blogs`): choose one surface. Recommendation: `/guides`.
2. Fitment guarantee, return policy, service areas, Gujarat vs Ahmedabad wording: TBD.
3. Waterproof, durability, rust claims: avoid unless owner provides tests.
4. Price figures in posts go stale: store them from the catalog and refresh at each review (existing guides hardcode prices in `lib/guides/models.ts`, so a price change needs a code edit).
5. ~120 products and 44 models is a small catalog: model-by-model posts will run out around week 12. Plan hubs, refreshes and trust content for the next quarter.
6. This report was built without live SERP or volume data, so the ranking and who-ranks claims are untested.
