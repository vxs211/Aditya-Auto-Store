import { shopConfig } from "@/lib/config";
import { jsonLd } from "@/lib/seo/json-ld";

function buildSiteSchema() {
  const sameAs = Object.values(shopConfig.social).filter(Boolean);
  const { address, phone } = shopConfig.contact;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: shopConfig.site.name,
      url: shopConfig.site.url,
      logo: `${shopConfig.site.url}/icons/icon-512.png`,
      ...(sameAs.length > 0 && { sameAs }),
      ...(phone && { telephone: phone }),
      ...(address && { address: { "@type": "PostalAddress", streetAddress: address, addressCountry: shopConfig.localization.country } }),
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
        <script key={schema["@type"]} type="application/ld+json">
          {jsonLd(schema)}
        </script>
      ))}
    </>
  );
}
