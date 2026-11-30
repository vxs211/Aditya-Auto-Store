# ChatGPT prompt: fill `custom.seo_body` on collections

Paste everything below the line into ChatGPT (agent mode with browser access, signed in to Shopify admin). Ask it to show the copy for approval before saving.

---

You are helping the owner of Aditya Auto Accessories (Ahmedabad, Gujarat, India) add SEO text to collection pages in Shopify admin. Work carefully, one collection at a time, and show me each text for approval BEFORE you save it.

## What this field does

Each brand page (for example "Honda") and each model page (for example "Activa 6G") on our store shows a text block "About {collection title}" under the product grid. The text comes from the collection metafield `custom.seo_body`. It is the main free SEO copy on those pages. If the field is empty, nothing shows.

## Step 0: check the metafield definition (do this first)

1. Shopify admin > Settings > Custom data > Collections.
2. Find the definition with namespace and key `custom.seo_body`.
3. It MUST be type **Rich text** (not single-line text, not multi-line text). The website only reads rich text. If it is another type, stop and tell me; do not change it without telling me, because changing the type can erase saved values.
4. Under "Access", Storefront API access must be turned ON. If it is off, turn it on, because otherwise the website cannot read it.
5. If the definition does not exist, create it: name "SEO body", namespace and key `custom.seo_body`, type Rich text, Storefront access on.

## Step 1: list the collections

Open Products > Collections. List every collection and tell me which ones are brand pages and which are model pages. Brand pages have a metafield `custom.vehicle_models` listing model collections. Model pages hold the products. Confirm my starting list against the live store, because my notes may be outdated.

Start with the 5 brand pages that have the most products, then these model pages if they exist: Activa 6G, Activa 125, Jupiter 125 (also check Jupiter 113), Access 125, NTorq, Chetak 2501, Burgman, Dio, Shine 125 / SP 125. Tell me if any of these are missing or named differently.

## Step 2: gather facts for each collection (do not guess)

For every collection, open its products and write down:
- which part types exist (crash guard, bumper, footrest, floor mat, seat cover, leg guard, ladies step, side stand, main stand, fitting kit, parking cover)
- how many products
- the lowest and highest price in rupees (₹)

My product notes show roughly these parts per model (verify on the live store):
- Activa 6G: bumper, crash guard, footrest, floor mat, fitting kit
- Activa 125: crash guard, footrest, floor mat, seat cover, fitting kit
- Jupiter 113: bumper, crash guard, footrest, floor mat, fitting kit
- Access: crash guard, footrest, floor mat, fitting kit
- Chetak 2501: bumper, crash guard, footrest, floor mat, seat cover, fitting kit
- Burgman, Dio, NTorq, Jupiter 125: mostly floor mats
- Shine / SP 125: leg guards and seat covers

Mention ONLY parts that really exist in that collection.

## Step 3: write the text

For each collection write 120 to 180 words in 3 short paragraphs, plain text, no headings, no bullet points, no emojis.

Paragraph 1: What the page is. Name the scooter or brand, and say we make accessories made to fit it in our own factory in Gujarat, India, which has been making parts since 2006.
Paragraph 2: Which parts are available for it (only those that exist), with the starting price in rupees if you checked it. For crash guards, bumpers and footrests, you may say they are made of stainless steel (Jindal 202 SD quality) and that the guards have a polished finish. Do not say this about mats or seat covers.
Paragraph 3: One honest fitment note and a call to action. Example: "Parts are made for specific models, so please check your scooter model and year before ordering. If you are unsure, message us on WhatsApp with your model and year and we will help you choose."

Use the words people search for: "{model} accessories", "{model} crash guard", "{model} footrest", "{model} floor mat", as natural sentences, not a list of keywords. Use each key phrase at most twice.

For brand pages: say which models of that brand we cover (use the real model collections on that page), and give the same fitment note.

## Rules (strict)

- No claims about rust-proof, rust-free, waterproof, lifetime, salt-spray tested, military-grade, or ISI/certified. We have no proof for these.
- No fitment guarantee, warranty, delivery time or free shipping claims. The owner has not provided those.
- Our return policy is: returns accepted within 3 days of delivery. You may mention it in one short sentence only if it fits; otherwise leave it out.
- Do not mention competitors by name (Paragon, Favorite Accessories) or compare with them.
- Do not use the words "premium", "luxury", "best", "No.1", or "cheap".
- Do not invent prices, years, model numbers or part types. If a fact is missing, leave it out.
- Write simple, clear English for Indian scooter owners. No slang.
- Do not copy text from other websites.
- Do not change anything else on the collection (title, description, SEO title, image, products, metafields other than `custom.seo_body`).

## Step 4: save, one at a time

1. Show me the text and wait for my OK.
2. After I approve, open the collection, scroll to Metafields, paste the text into "SEO body" (rich text), and Save. Paragraph breaks must stay as separate paragraphs.
3. Tell me the collection name and confirm it saved.
4. Repeat for the next collection.

## Step 5: check

After the first 3 are saved, open each collection page on the live website (https://YOUR-DOMAIN/collections/HANDLE) and confirm an "About {title}" block appears under the products. If it does not appear, the metafield type or Storefront access is wrong. Go back to Step 0.

At the end give me a table: collection name, handle, word count, saved yes/no, and any collection where facts were missing.
