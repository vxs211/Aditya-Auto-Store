import { GUIDES } from "@/lib/guides";
import { getCollections } from "@/lib/collections/server";
import { shopConfig } from "@/lib/config";
import { summarizeText } from "@/lib/content";
import { escapeMarkdown } from "@/lib/markdown";
import { getShopPolicies } from "@/lib/policies/server";

export async function GET(): Promise<Response> {
  const { description, name, url } = shopConfig.site;
  const { country, language } = shopConfig.localization;
  const [collections, policies] = await Promise.all([
    getCollections({ limit: 50 }).catch(() => []),
    getShopPolicies().catch(() => []),
  ]);
  const collectionLinks = collections.map((collection) => {
    const link = `[${escapeMarkdown(collection.title)}](${url}${collection.path})`;
    const summary = summarizeText(collection.description);
    return summary ? `- ${link}: ${escapeMarkdown(summary)}` : `- ${link}`;
  });
  const policyLinks = policies.map(
    (policy) => `- [${escapeMarkdown(policy.title)}](${url}/policies/${policy.handle})`,
  );

  const guideLinks = GUIDES.map(
    (guide) => `- [${escapeMarkdown(guide.title)}](${url}/guides/${guide.slug}): ${escapeMarkdown(guide.description)}`,
  );

  return new Response(
    `# ${escapeMarkdown(name)}

> ${escapeMarkdown(summarizeText(description))}

Home, product, collection, and search pages return Markdown with an \`Accept: text/markdown\` header or at the page URL with \`.md\` appended (\`/index.md\` for the home page). Prices and availability use Shopify country \`${country}\` and language \`${language}\`.

## When to use this store

Use the catalog to find scooter accessories by model and compare current prices and availability. Check the product details for fitment; if the model, year, or mounting method is unclear, contact the store before recommending a part. Use the published FAQ, return policy, and contact page for store policies and support.

## Buy for a shopper

Catalog search, live availability, carts, and checkout come from Shopify through the Universal Commerce Protocol (UCP).

- [UCP profile](${url}/.well-known/ucp): Supported UCP versions, capabilities, and payment handlers.
- UCP MCP endpoint: \`POST ${url}/api/ucp/mcp\` with JSON-RPC; call \`tools/list\` for tools and schemas.

1. Find products with \`search_catalog\`, then get exact pricing, variants, and real-time availability with \`get_product\` or \`lookup_catalog\`.
2. Build a cart with \`create_cart\` and \`update_cart\`.
3. Create a checkout with \`create_checkout\`, then set the shipping address and method with \`update_checkout\`.
4. Call \`complete_checkout\` only after the shopper explicitly approves the payment.
5. Track the order with \`get_order\`.

Every call requires \`meta.ucp-agent.profile\`, your agent's UCP profile URL. Pass the shopper's \`address_country\` and \`currency\` in \`context\` for accurate prices and availability. Back off when the endpoint returns \`429\`.

## Policies

${[
  ...policyLinks,
  `- Policy and FAQ questions: Shopify's \`ask_business\` is available through \`POST ${url}/api/ucp/mcp\` to agents declaring \`dev.ucp.common.ask\`. Check \`tools/list\` for availability. Answers can conflict with the storefront; verify them against the [return policy](${url}/return-policy) and [contact page](${url}/contact) before relying on them.`,
].join("\n")}

## Browse

- [All products](${url}/collections/all): The full product catalog.
- [Scooter accessory guides](${url}/guides): Advice on choosing and fitting accessories.
- [Frequently asked questions](${url}/faq): Fitment, orders, and support.
- [Return and refund policy](${url}/return-policy): Returns, replacements, and refunds.
- [Contact](${url}/contact): Contact the store for product and order questions.
${collectionLinks.length > 0 ? `\n## Collections\n\n${collectionLinks.join("\n")}\n` : ""}
${guideLinks.length > 0 ? `## Guides\n\n${guideLinks.join("\n")}\n\n` : ""}## Discovery

- [Sitemap](${url}/sitemap.xml): Complete index of product and collection URLs.
- [Robots](${url}/robots.txt): Crawl policy.
`,
    {
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        "Content-Type": "text/plain; charset=utf-8",
      },
    },
  );
}
