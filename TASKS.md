# Tasks (Claude writes, Codex executes)

Status values: `todo` | `doing` | `review` | `done` | `blocked`

Template:

## T-001 <title>
- Status: done
- Model tier: plan | exec | light
- Files: <paths>
- Do: <exact change>
- Done when: <check, e.g. `pnpm exec tsc --noEmit` passes>
- Notes:

<!-- add tasks below -->

## T-001 Collection pages: add a server-rendered buying guide below the product grid
- Status: done
- Model tier: exec
- Files: lib/collections/index.ts (add `COLLECTION_GUIDE_COPY`, next to `COLLECTION_BUYING_COPY`), components/collections/collection-page.tsx (render it after `CollectionBrowseFrame`)
- Do: Site audit flags 22 collection pages at 87-199 words (access-125-old-model-accessories, activa-125-next-gen-2025, activa-3g-4g-5g, all, bajaj-chetak-accessories, bajaj-chetak-c2501-accessories, bajaj-chetak-ev-accessories, best-sellers, burgman-bull-accessories, burgman-street-accessories, chetak-black-accessories, chetak-c2501-black-accessories, honda-shine-leg-guard, honda-unicorn-leg-guard, leg-guard-honda-shine-sp, suzuki-accessories, tvs-accessories, tvs-iqube-accessories, tvs-jupiter-113-next-gen-accessories, tvs-jupiter-125-accessories, yamaha-accessories, yamaha-fascino-bs6-accessories) plus `/collections`. Add `COLLECTION_GUIDE_COPY: Readonly<Partial<Record<string, { heading: string; paragraphs: string[]; questions?: {question: string; answer: string}[] }>>>` and render it as plain server HTML (`<section>`, `<h2>`, `<p>`) under the grid, in the same Container. Aim for 250-400 words per handle. Each entry: a direct 1-3 sentence answer first, what parts exist for the model, how to check fitment (model name on paperwork, compare mounting area, contact the store), and 3 question-style H2/H3s with answers. Link to related `/guides/<slug>` pages that exist in lib/guides and to the collection's product types. Handles without an entry render nothing. Copy stays inline per AGENTS.md rule 6.
- Facts rule: use only facts already in the repo (lib/guides/*.ts, product titles, shopConfig, `/llms.txt` copy: own factory since 2006, footrests, bumpers, crash guards, matting, seat covers). No invented prices, materials, warranty terms, fitment claims, stock counts or review numbers. Where unknown, tell the reader to check the product page or contact the store.
- Done when: `pnpm exec tsc --noEmit` and the existing lint pass; `curl` of `/collections/activa-6g` and two other handles shows the new section; no layout shift in the product grid.
- Notes: Done by Claude in-session at the user's request. Copy lives in lib/collections/guide-copy.ts, rendered by components/collections/collection-guide.tsx.

## T-002 Collections index, /collections/all and best-sellers: add intro copy
- Status: done
- Model tier: exec
- Files: app/collections/page.tsx, app/collections/all/page.tsx, lib/collections/index.ts
- Do: `/collections` (87 words), `/collections/all` (188) and `/collections/best-sellers` (88) get a 150-250 word intro: what the store sells (scooter footrests, bumpers, crash guards, floor mats, seat covers), how to find your model, link to `/guides/find-accessories-for-your-scooter` and `/faq`. Reuse `COLLECTION_GUIDE_COPY` from T-001 for best-sellers and all; the index page gets its own inline block. Same facts rule as T-001.
- Done when: tsc and lint pass; the three URLs render the copy server-side.
- Notes:

## T-003 Model guides: expand the seven thin guides
- Status: done
- Model tier: exec
- Files: lib/guides/models.ts
- Do: These guides measured 160-199 words: bajaj-chetak-accessories-guide, hero-pleasure-accessories-guide, honda-activa-accessories-guide, ola-s1-vida-vx2-accessories-guide, suzuki-avenis-accessories-guide, tvs-jupiter-accessories-guide, and keep-your-scooter-safe-this-monsoon (that one is in lib/guides/more.ts; edit it there). For each, add 2-3 sections to reach about 500-700 words: how to confirm your exact model/year, parts vs kit (point to the existing kit product links), fitting notes in general terms, care and what to ask the store, and a `faqs` array of 3-4 genuine questions (the `Guide.faqs` field already feeds FAQPage schema). Keep existing links and `/products/...` paths as they are. Same facts rule as T-001.
- Done when: tsc and lint pass; each listed guide URL renders at least 450 words; FAQPage JSON-LD appears on each.
- Notes:

## T-004 /guides, /faq, /contact, /track-order: add visible copy
- Status: done
- Model tier: exec
- Files: app/guides/page.tsx, app/faq/page.tsx, app/contact/page.tsx, app/track-order/page.tsx (create only if the route exists; otherwise skip and say so in REPORT.md)
- Do: `/guides` (92 words): add a 100-150 word intro above the list on who the guides are for and how to pick one. `/faq` (181) and `/contact` (194): add a short intro paragraph each (what the store can confirm: fitment, order status, returns; how to reach it using details already on the page). `/track-order` (not counted in the audit): add 2-3 sentences on where to find the order number and what to expect; skip if the page is a Shopify-hosted redirect.
- Done when: tsc and lint pass; each page shows the new copy; existing FAQ schema unchanged.
- Notes: Done in-session. /track-order skipped: it already has steps and explanatory copy.
