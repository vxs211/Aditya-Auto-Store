# AEO/GEO strategy: adityaautoaccessories.in

Audit date: 2026-12-07. Method: live fetch of home, `/llms.txt`, `/robots.txt`, sitemap, one collection (`/collections/activa-6g`), one product (`/products/fascino-bumper`), `/faq`, `/guides` and two guides. Pages were sampled, not crawled in full.

## 1. Current AI visibility (GAP)

Not tested. No access to ChatGPT, Perplexity, Gemini, Google AI Overviews or Claude search from this environment. Which of the 18 priority queries already cite the site is unknown. Section 3 lists the queries for manual testing. Everything below is a technical audit only.

## 2. 5-layer scorecard (verified findings)

| Layer | Status | Evidence |
|---|---|---|
| 1. Extractable structure | Partial | Guides are long (about 5,000 words on the footrest guide) and have H2s. The Activa 6G collection page has almost no body copy, only a title and the products. Collection H2s are not question-phrased. |
| 2. Citation worthiness | Weak | The sampled guide has Article schema but no `datePublished` or `dateModified` in the JSON-LD. No named author Person entity found. No original data or methodology section confirmed. |
| 3. Structured data | Good base, gaps | Present: Organization+AutoPartsStore (with `sameAs`), WebSite, BreadcrumbList, CollectionPage, Product (with Brand, Offer, MerchantReturnPolicy), FAQPage on `/faq` and one guide, Article on guides. Missing: Product `aggregateRating`/`review`, `gtin`/`mpn`, `material`; Person author schema; HowTo on the install guide; FAQPage on collections. |
| 4. AI accessibility | Strong | `/llms.txt` live and detailed. `robots.txt` allows all crawlers (GPTBot, ClaudeBot, PerplexityBot and Google-Extended return 200). Markdown versions via `Accept: text/markdown` and `.md`. UCP profile returns 200. Sitemap index includes products, collections, pages and blogs. |
| 5. Entity signals | Partial | `sameAs` links to Facebook, Instagram and LinkedIn. The LinkedIn link is a personal-style `/in/` URL rather than a company page. No Wikidata or Google Business Profile reference found. Review signals appear minimal in page output. |

## 3. Priority queries (all 18 selected)

Fitment: (1) Best footrest for Activa 6G (2) Activa 125 Next Gen 2025 accessories (3) Which crash guard fits Jupiter 125? (4) TVS Jupiter 113 Next Gen accessories (5) Suzuki Access 125 BS6 accessories (6) Burgman Street accessories 2026 (7) Bajaj Chetak accessories: bumper and footrest (8) TVS iQube accessories (9) Honda Shine SP leg guard.
Product type: (10) What is a scooter footrest and does it improve comfort? (11) Crash guard vs bumper (12) Are scooter floor mats worth it? (13) Best scooter seat cover material for Indian summers.
Trust: (14) Best scooter accessory brand made in India (15) Aditya Auto Accessories reviews (16) Where to buy scooter accessories online in India with returns.
How-to: (17) How to choose accessories for a specific model (18) How to install a footrest without drilling.

Manual test: ask each query in ChatGPT, Perplexity, Gemini, Google AI Overviews and Claude. Record cited domains and positions in a sheet. Re-run quarterly.

Existing guides that already map to queries: 1 -> `activa-6g-accessories-guide`; 3/4 -> `tvs-jupiter-accessories-guide`; 7 -> `bajaj-chetak-accessories-guide`; 11 -> `scooter-leg-guard-bumper-front-guard-explained`; 10 -> `footrests-and-leg-guards-explained`; 16 -> `local-shop-or-online-scooter-accessories`; 17 -> `find-accessories-for-your-scooter`; 18 -> `how-to-install-a-scooter-guard-at-home`. No guide found for queries 2 (Activa 125), 5 (Access 125), 6 (Burgman), 8, 9, 12, 13, 14, 15. `suzuki-avenis-accessories-guide` covers Avenis, not Access or Burgman. Extend the P2 guide list in section 4 to cover 2, 5 and 6.

## 4. Remediation plan

**P1: quick, high value**
1. Add `datePublished` and `dateModified` to Article JSON-LD on all guides, and show both dates on the page.
2. Add a named author (Person schema with `sameAs`) to guides. Use a real person at the factory.
3. Add 2-3 sentences of direct-answer copy plus 3-5 question-style H2s and FAQPage schema to each model collection page (Activa 6G, Jupiter, Access, Chetak, Burgman, iQube).
4. Add HowTo schema to `how-to-install-a-scooter-guard-at-home`.

**P2: content gaps**
5. Write guides for queries 8 (iQube), 9 (Honda Shine SP leg guard), 12 (floor mats), 13 (seat cover material). Open each with a 1-3 sentence answer and put fitment/spec data in a table.
6. Add original facts to guides: material gauge, coating spec, fitment by model year, factory-since-2006. State how each was measured.

**P3: entity and trust**
7. Product schema: add `aggregateRating`/`review` from real reviews only, plus `gtin`/`mpn` where they exist and `material`.
8. Replace or add a LinkedIn company page in `sameAs`. Create a Google Business Profile and a Wikidata entry only if the notability bar is met. Do not force Wikipedia.
9. Add a Trustpilot or Google reviews source and link it from the site. Needed for query 15.

**Keep as is:** llms.txt, robots.txt, Markdown pages, UCP, sitemap.

## 5. Roadmap

| Week | Work |
|---|---|
| 1 | P1 items 1-4, then validate in Rich Results Test and Schema.org Validator |
| 2-3 | Collection copy and FAQ blocks, then guides for queries 8, 9, 12, 13 |
| 4 | P3 entity and review work, then run the baseline AI visibility test |
| Quarterly | Re-test the 18 queries and update guides' `dateModified` only when content really changes |

## 6. Not verified

- AI citation status for any query (section 1).
- Whether guides have visible author bylines. A raw HTML check found the word "author" but not a Person entity.
- Whether review data exists on product pages. Only the home page was grepped.
- Schema validity was not run through Google's validators.
