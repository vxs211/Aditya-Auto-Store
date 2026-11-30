import { shopConfig } from "@/lib/config";
import { jsonLd } from "@/lib/seo/json-ld";
import type { Image } from "@/lib/media/types";
import type { Money } from "@/lib/money/types";

interface ProductSchemaData {
  availableForSale: boolean;
  currencyCode: string;
  description: string;
  handle: string;
  images: Image[];
  offerCount: number;
  priceRange: {
    maxVariantPrice: Money;
    minVariantPrice: Money;
  };
  sku?: string;
  title: string;
  vendor?: string;
}

// Mirrors /return-policy: returns accepted within 3 days of delivery.
const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  merchantReturnDays: 3,
  merchantReturnLink: `${shopConfig.site.url}/return-policy`,
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
};

interface ProductSchemaProps {
  product: ProductSchemaData;
}

export function ProductSchema({ product }: ProductSchemaProps) {
  const url = `${shopConfig.site.url}/products/${product.handle}`;
  const availability = product.availableForSale
    ? "https://schema.org/InStock"
    : "https://schema.org/OutOfStock";
  const { maxVariantPrice, minVariantPrice } = product.priceRange;
  // Google merchant listings require an Offer; an AggregateOffer only qualifies for product snippets.
  const singlePrice =
    minVariantPrice.amount === maxVariantPrice.amount &&
    minVariantPrice.currencyCode === maxVariantPrice.currencyCode;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.images.map((img) => img.url),
    brand: product.vendor
      ? {
          "@type": "Brand",
          name: product.vendor,
        }
      : undefined,
    offers: singlePrice
      ? {
          "@type": "Offer",
          availability,
          itemCondition: "https://schema.org/NewCondition",
          hasMerchantReturnPolicy: returnPolicy,
          price: minVariantPrice.amount,
          priceCurrency: product.currencyCode,
          url,
        }
      : {
          "@type": "AggregateOffer",
          availability,
          itemCondition: "https://schema.org/NewCondition",
          highPrice: maxVariantPrice.amount,
          lowPrice: minVariantPrice.amount,
          offerCount: product.offerCount,
          priceCurrency: product.currencyCode,
          url,
        },
    sku: product.offerCount === 1 ? product.sku : undefined,
  };

  return <script type="application/ld+json">{jsonLd(schema)}</script>;
}
