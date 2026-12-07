import { shopConfig } from "@/lib/config";
import { jsonLd } from "@/lib/seo/json-ld";
import { returnPolicySchema } from "@/lib/seo/return-policy";

function buildSiteSchema() {
  // Skip placeholder search-result links; they are not profile pages.
  const sameAs = Object.values(shopConfig.social).filter(
    (url): url is string => Boolean(url) && !/\/search/.test(url as string),
  );
  const { address, phone } = shopConfig.contact;
  return [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "AutoPartsStore"],
      name: shopConfig.site.name,
      foundingDate: "2006",
      url: shopConfig.site.url,
      logo: `${shopConfig.site.url}/icons/icon-512.png`,
      // Store-wide default; product offers carry their own policy, including the old model exception.
      hasMerchantReturnPolicy: returnPolicySchema,
      ...(sameAs.length > 0 && { sameAs }),
      ...(phone && { telephone: phone }),
      ...(address && {
        address: {
          "@type": "PostalAddress",
          streetAddress: address,
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          addressCountry: shopConfig.localization.country,
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: shopConfig.site.name,
      url: shopConfig.site.url,
      inLanguage: shopConfig.localization.locale,
      potentialAction: {
        "@type": "SearchAction",
        target: `${shopConfig.site.url}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

export function SiteSchema() {
  const schemas = buildSiteSchema();
  return (
    <>
      {schemas.map((schema) => (
        <script key={String(schema["@type"])} type="application/ld+json">
          {jsonLd(schema)}
        </script>
      ))}
    </>
  );
}
