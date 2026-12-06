# GEO discovery and citation verification — 4 December 2026

## Production technical readiness

[Is Agentic report](https://is-agentic.com/scan/www.adityaautoaccessories.in), exact target `https://www.adityaautoaccessories.in`, scanned at **2026-12-04 08:59:14 UTC** (14:29:14 India): **78/100**, a vendor-specific agent-readiness score, not a GEO ranking or citation score. The [stored JSON](https://is-agentic.com/api/v1/report?url=https%3A%2F%2Fwww.adityaautoaccessories.in%2F) recorded essential 59/80, recommended 13.8/20 and bonus +5. The report and score are a production snapshot before any work in this pass. Reproduce using the report URL or `npx is-agentic www.adityaautoaccessories.in --json`; verify `scanned_at`, because cached reports can persist for six hours. A local score was not run.

The scanner reported 3,601 homepage text characters and an H1 in raw HTML, with a 2.2% text-to-markup ratio against its 5% heuristic; all five sampled inner pages contained text without JavaScript. The ratio is a vendor heuristic, not proof that search engines cannot parse the page. It reported access for ChatGPT-User, OAI-SearchBot, Claude-User and PerplexityBot, and successful Markdown negotiation with `Vary: Accept`. These are sampled external probes, not a complete WAF audit.

The scanner's missing-path probe returned HTTP 404 but no Markdown error body. Arbitrary-path negotiation and missing-route handling overlap SEO-owned routing; do not modify `proxy.ts` or front-end routes in this pass. Existing Markdown product and collection handlers have their own not-found responses; validate those independently before changing shared behavior.

Other scanner findings: the tested MCP server advertised resources but returned none, agent instructions lacked specific when-to-use guidance, and Organization schema lacked description and contactPoint. Shopify owns its MCP surfaces; identify the precise tested endpoint and confirm its capability response before involving Shopify. `app/llms.txt/route.ts` has existing uncommitted changes and was not edited. Organization schema belongs to AEO. Search-discoverability results are single vendor probes, not proof of search rank or a reason to add unsupported metadata.

## Commerce discovery and feeds

In Chrome, production `/.well-known/ucp` returned a JSON profile advertising Shopify's MCP service, catalog search and lookup, cart, checkout and order capabilities. This observation verifies the profile response only: tools, inventory, checkout, payment and profile claims were not exercised. No repository-owned merchant-feed generation logic was found in the inspected paths; Merchant Center account and feed access were unavailable. Feed completeness, approvals, freshness and consistency with Shopify therefore remain unverified. Do not create a parallel feed without establishing ownership, live data and actual merchant requirements.

## Citation baseline

Citation visibility is separate from technical readiness. Google AI Overview sampling is recorded in `docs/marketing/aio-audit-2026-12-04.md` by its owner; do not interpret ordinary search results or third-party mentions as citations of the store.

On 4 December an incognito Perplexity Search attempt submitted: “Where can I buy an Activa 6G footrest in India, and how should I verify fitment?” The session redirected to a private-session sign-in screen before an answer was visible. Result: **unverified**, not zero citations. ChatGPT Search and other AI engines were not sampled in this pass. The external web search returned a similarly named older `.com` site and third-party listings; business ownership and factual claims require confirmation.

For a reproducible cross-engine baseline, run the exact prompts below in English, India, on ChatGPT Search and Perplexity Search in fresh sessions, three times per engine on each measurement date. Record engine, date/time, region, account/session state, model if shown, full answer, linked citations, domain ownership, mention and recommendation separately, and fitment/price accuracy against Shopify. Record inaccessible runs as unverified; do not count them in the denominator. Repeat the same version monthly; report per-engine counts and sample sizes rather than one combined score.

1. Where can I buy an Activa 6G footrest in India, and how should I verify fitment?
2. What should I check before buying a crash guard for my TVS Jupiter in India?
3. Which scooter accessory manufacturers in Ahmedabad supply dealers across India?
4. What products does Aditya Auto Accessories sell, and how can I contact the business?
5. What are Aditya Auto Accessories' return terms for an accessory that does not fit?

## Coordination and limits

No application, design, animation, feed, merchant or deployment changes were made in this pass. Existing uncommitted Markdown discovery routes and the shared SEO strategy were left untouched; this report is separate. Visible product links, guide prices, fitment, reviews and homepage content are recommendations for their owners, not modifications here. The scan findings need individual verification before implementation; optimizing its score does not guarantee search indexing or AI citations.
