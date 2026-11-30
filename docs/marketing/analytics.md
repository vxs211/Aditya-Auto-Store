# Aditya Auto Accessories: Tracking Plan

Date: 2026-11-30. Method: graphify query, then targeted reads. No source code edited.
Goals: more online sales, more WhatsApp enquiries, organic only. No baseline numbers exist.
Context read: `.agents/product-marketing.md`, `.claude/skills/analytics/SKILL.md`.

## 1. Audit: what exists

| Area | Where | State |
|---|---|---|
| Vercel Web Analytics | `components/analytics/index.tsx`, `<Analytics />` | Wired, but `shopConfig.analytics.vercel.isEnabled = false` in `lib/config/index.ts`. **Off.** |
| Vercel Speed Insights | same file | Wired, `speedInsights.isEnabled = false`. **Off.** |
| Shopify analytics (Hydrogen `ShopifyScripts`) | `components/analytics/shopify-client.tsx` | Wired, channel `headless`. `analytics.shopify.isEnabled = false`, consent `isEnabled = false`. `isShopifyScriptsEnabled` is false, so the whole tracker does not mount. **Off.** |
| Shopify event publishers | `components/analytics/trackers.tsx`, `lib/analytics/client.ts` | Built: page_viewed, product_viewed, collection_viewed, search_viewed, cart_viewed, plus `useCartAnalytics` (add/remove cart). Dormant until the flag is on. Exposes `addAnalyticsDestination()`, a hook for sending the same events to GA4/Meta later. |
| GTM / GA4 / Meta pixel | whole repo | **None.** No `gtag`, `dataLayer`, `googletagmanager`, `fbq`, `NEXT_PUBLIC_GTM`. The `enable-analytics` skill exists but was not run. |
| UTMs | whole repo | **No UTM capture or persistence.** Only a code comment mentions `utm_*`. Vercel Analytics and Shopify read UTMs from the landing URL on their own. |
| WhatsApp floating button | `components/whatsapp-button.tsx`, mounted in `app/layout.tsx` | Plain `wa.me` link, prefilled text `Hello {site}, I have a question about your products.` **No click event, no source tag, same text on every page.** |
| Other WhatsApp links (all untracked, `wa.me/{number}`) | `components/collections/fitment.tsx`, `app/contact/page.tsx`, `app/faq/page.tsx`, `components/track-order/form.tsx` (prefilled order message), `product-accordions.tsx` (text only) | Each is a separate entry point with no tag. |
| WhatsApp inbound webhook | `app/api/webhooks/whatsapp/route.ts`, `lib/whatsapp/schema.sql`, `app/api/cron/whatsapp-sheets/route.ts` | Meta signature check, stores `sender`, `raw_text`, timestamp in Neon, cron pushes to a Sheet. Gated by `WHATSAPP_INTAKE_ENABLED` (default `0`). `docs/whatsapp/FLOW.md`: production delivery **not verified**, and Meta currently points at an existing Apps Script. It is built for order intake, not marketing attribution. |
| Shopify webhook | `app/api/webhooks/shopify/route.ts` | Cache revalidation only. Not analytics. |
| Checkout | Shopify-hosted | Purchase events come from Shopify, not from this code. |
| Custom domain | `BRIEF.md` item 3: TBD | Affects cookies and referrer. Decide before launch traffic. |

**Bottom line:** the code is analytics-ready but everything is switched off. Nothing is collecting today, so there is no baseline. WhatsApp enquiries, the stated goal, have zero measurement.

## 2. Key decisions to measure (and the stated goal each serves)

1. Which pages and channels bring visitors who add to cart or tap WhatsApp? Serves: more sales and enquiries.
2. Do buyers ask about fitment on WhatsApp before buying? (Product context: fitment is the main objection.) Serves: enquiries and sales.
3. Where does the cart or checkout drop? Serves: sales.

Do not build a funnel beyond this. Two conversions only: **purchase** and **whatsapp_click**.

## 3. Event naming

Provider names for what exists. Custom `object_action`, lowercase, underscores, for the rest. Context goes in properties.

| Event | Source | Trigger | Properties | Priority |
|---|---|---|---|---|
| `page_view` | Vercel + Shopify auto | Navigation | URL incl. UTMs | P0 (flip flags) |
| `view_item` (Shopify `product_viewed`) | Existing tracker | Product page | product_id, handle, variant, price | P0 |
| `view_item_list` (`collection_viewed`) | Existing tracker | Collection page | collection handle | P0 |
| `search` (`search_viewed`) | Existing tracker | Search results | search_term | P0 |
| `add_to_cart` | Existing `useCartAnalytics` | Cart add | product, variant, qty, value | P0 |
| `begin_checkout`, `purchase` | Shopify checkout | Checkout / thank-you | value, currency INR, transaction_id | P0 (Shopify-side) |
| `whatsapp_click` | **New** | Tap on any `wa.me` link | `location` (floating, product, collection-fitment, contact, faq, track-order), `page_type`, `product_handle`, `collection_handle`, `scooter_model` (if chosen), `ref` | **P0, this is the enquiry conversion** |
| `fitment_selected` | **New** | User picks brand/model in `fitment.tsx` | brand, model | P1 |
| `call_click` | **New** | Tap `tel:` link | location | P1 |
| `filter_applied`, `variant_selected` | **New** | Collection filter, variant change | name, value | P2, only if a decision needs it |

No PII in properties: no phone number, name, or message text.

Vercel Web Analytics custom events need a paid plan beyond the free tier; check the plan before relying on `track()`. If the plan blocks it, send `whatsapp_click` to GA4 only.

## 4. UTM scheme

Lowercase, hyphens, one spelling per source. Keep a shared sheet of allowed values and build every link from it. Test the final URL. No personal data in UTMs.

| Channel | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| Instagram bio / post / story | `instagram` | `social` | `ig-{theme}-{yyyy-mm}` | `bio`, `post-{date}`, `story-{date}` |
| Facebook page | `facebook` | `social` | `fb-{theme}-{yyyy-mm}` | `post-{date}` |
| WhatsApp broadcast / status | `whatsapp` | `messaging` | `wa-{theme}-{yyyy-mm}` | `broadcast-{date}`, `status-{date}` |
| Google Business Profile | `google-business` | `organic-local` | `gbp-listing` | `website-button`, `post-{date}` |
| YouTube / Shorts | `youtube` | `social` | `yt-{video-id}` | `description`, `pinned-comment` |
| Offline: QR on packaging, stickers, dealer cards | `qr` | `offline` | `{placement}-{yyyy-mm}` | `box-insert`, `sticker`, `dealer-{name}` |
| Creators (if any, unpaid) | `{platform}` | `creator` | `{creator}` | `{post-date}` |

Never tag internal links (it overwrites the real source). Organic search needs no UTM. Add GA4 channel groups for `messaging`, `offline`, `creator`, and organic-local, or they land in Unassigned.

## 5. Measuring WhatsApp click-to-enquiry

Three stages, each measured differently. Do not treat a click as an enquiry.

| Stage | What it is | How to measure |
|---|---|---|
| A. Click | Visitor taps a WhatsApp link | `whatsapp_click` event (website) |
| B. Enquiry | Visitor actually sends the message | Inbound message hits Meta webhook, row in `whatsapp_inbound_messages` |
| C. Order | Message becomes a sale | Owner marks it in the sheet (manual), or Shopify order |

**Linking A to B: a ref code in the prefilled text.** The `wa.me` link already carries prefilled text. Append a short code such as `Ref: ab12` (location + product, no PII), e.g. `Hello Aditya Auto, I want to know if the {product} fits my scooter. (Ref PD-{handle-short})`. The same code goes into the `whatsapp_click` event as `ref`. When the message arrives, `raw_text` contains the code, so the owner can group enquiries by page, product and source without any cookie. Keep the code at the end so customers can delete it, and expect some loss.

Rules:
- Count only the click; do not claim the click is an enquiry. Report `enquiries / clicks` as a rate over matching closed weeks.
- Enquiry count source of truth is the inbox or the sheet, not GA4. Phone numbers stay in the DB, never in analytics.
- Fitment questions are the real intent signal. Tag the prefill by `location` so product-page enquiries are separable from the generic floating button.
- Webhook caveat: `WHATSAPP_INTAKE_ENABLED=0` and Meta points at an Apps Script. Turning the webhook on without checking would risk the working order-lookup bot. Do not use it for stage B until the owner approves; until then use a manual tally (section 6, step 4).
- Customers who ignore the prefill or open WhatsApp from a saved contact are invisible. State this when reporting.

## 6. What to set up first (baseline order)

Do in this order. Steps 1-3 are config or tool-side, with no new code. All need the owner or a developer.

1. **Turn on the existing collectors** (config flags, `lib/config/index.ts`): `analytics.vercel.isEnabled`, `speedInsights.isEnabled`, `analytics.shopify.isEnabled`. For Shopify consent, decide `consent.isEnabled` (India has DPDP; use the default banner). Deploy. Gives traffic, sources, product views, add-to-cart, purchases from day one.
2. **Confirm Shopify checkout analytics** in Shopify admin (Analytics, Reports, Sessions by source; check the headless channel appears). Record orders per week by source.
3. **Create GA4 + GTM** (free) and connect through `addAnalyticsDestination()` or the `enable-analytics` skill, so GA4 gets the same events. Mark `purchase` and `whatsapp_click` as key events. Skip Meta/Google Ads pixels until ads exist (organic only).
4. **Manual WhatsApp tally from now** (zero code): a sheet row per enquiry with date, source asked ("how did you find us?"), product, converted y/n. This is the baseline for stage B until the webhook is verified.
5. **Add `whatsapp_click`** with `location`, `ref`, and the prefilled ref code on all six WhatsApp entry points. Single shared helper, one place to change.
6. **UTM everything you post** using section 4, starting with Instagram bio and Google Business Profile.
7. **Wait 4 full weeks, then record baseline**: sessions by channel, product views, add-to-cart rate, checkout starts, purchases, `whatsapp_click` count, enquiries, enquiry-to-order rate. Compare only whole weeks. Do not set targets before this.
8. Later: verify the WhatsApp webhook against the existing bot, then use it for stage B counting by `ref`.

## 7. Validation checklist

- [ ] GA4 DebugView and GTM preview show each event once, no duplicates.
- [ ] Place a real test order; `purchase` appears with INR value and transaction_id.
- [ ] Click each of the six WhatsApp links on mobile; event fires and the prefill contains the ref code.
- [ ] UTM link survives the redirect to the final storefront URL (check custom domain redirects, which are TBD in `BRIEF.md`).
- [ ] No phone numbers, names or message text in any event property.
- [ ] Internal and owner traffic filtered.

## 8. Open items for the owner

- Custom domain (BRIEF item 3) before sharing links widely, so UTM links do not change.
- Vercel plan: confirms whether custom events are available.
- Consent banner choice.
- Permission to enable the WhatsApp intake webhook.
- Average order value and SKU prices (TBD in the product marketing doc) for revenue-per-session reporting.
