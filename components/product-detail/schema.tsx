import { OLD_MODEL_COLLECTION_HANDLES } from "@/lib/collections";
import { shopConfig } from "@/lib/config";
import type { Image } from "@/lib/media/types";
import type { Money } from "@/lib/money/types";
import { buildProductUrl } from "@/lib/product";
import { getProductSchemaFacts } from "@/lib/product/server";
import type { ProductSchemaFacts } from "@/lib/product/types";
import { jsonLd } from "@/lib/seo/json-ld";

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

const returnPolicyLink = `${shopConfig.site.url}/return-policy`;

// Mirrors /return-policy: returns accepted within 3 days of delivery.
const returnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  merchantReturnDays: 3,
  merchantReturnLink: returnPolicyLink,
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
};

// Mirrors /return-policy: old model accessories cannot be returned; defects and transit damage are replaced.
const oldModelReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  merchantReturnLink: returnPolicyLink,
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
};

// Option names Google accepts as ProductGroup variesBy values.
const VARIES_BY: Record<string, string> = {
  color: "https://schema.org/color",
  colour: "https://schema.org/color",
  size: "https://schema.org/size",
  material: "https://schema.org/material",
  pattern: "https://schema.org/pattern",
};

function availabilityOf(availableForSale: boolean) {
  return availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";
}

function isOldModel(facts: ProductSchemaFacts | undefined) {
  return (
    facts?.collectionHandles.some((handle) => OLD_MODEL_COLLECTION_HANDLES.has(handle)) ?? false
  );
}

interface ProductSchemaProps {
  product: ProductSchemaData;
}

export async function ProductSchema({ product }: ProductSchemaProps) {
  const facts = await getProductSchemaFacts({ handle: product.handle });
  const url = `${shopConfig.site.url}/products/${product.handle}`;
  const hasMerchantReturnPolicy = isOldModel(facts) ? oldModelReturnPolicy : returnPolicy;
  const image = product.images.length > 0 ? product.images.map((img) => img.url) : undefined;
  const brand = product.vendor ? { "@type": "Brand", name: product.vendor } : undefined;
  const variants = facts?.variants ?? [];
  const variesBy = [
    ...new Set(
      (variants[0]?.selectedOptions ?? [])
        .map((option) => VARIES_BY[option.name.toLowerCase()])
        .filter(Boolean),
    ),
  ];

  // Google: a set of variants is a ProductGroup with one Offer per variant, never an AggregateOffer.
  // shortcut: past 250 variants only the first 250 are listed; page the query if a product grows that large.
  const schema =
    variants.length > 1
      ? {
          "@context": "https://schema.org",
          "@type": "ProductGroup",
          name: product.title,
          description: product.description,
          image,
          brand,
          url,
          productGroupID: facts?.id,
          variesBy: variesBy.length > 0 ? variesBy : undefined,
          hasVariant: variants.map((variant) => {
            const variantUrl = `${shopConfig.site.url}${buildProductUrl(product.handle, variant.selectedOptions)}`;
            return {
              "@type": "Product",
              name: `${product.title} - ${variant.title}`,
              description: product.description,
              image: variant.imageUrl ?? image,
              sku: variant.sku || undefined,
              url: variantUrl,
              offers: {
                "@type": "Offer",
                availability: availabilityOf(variant.availableForSale),
                itemCondition: "https://schema.org/NewCondition",
                hasMerchantReturnPolicy,
                price: variant.price.amount,
                priceCurrency: variant.price.currencyCode,
                url: variantUrl,
              },
            };
          }),
        }
      : {
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.title,
          description: product.description,
          image,
          brand,
          offers: {
            "@type": "Offer",
            availability: availabilityOf(variants[0]?.availableForSale ?? product.availableForSale),
            itemCondition: "https://schema.org/NewCondition",
            hasMerchantReturnPolicy,
            price: variants[0]?.price.amount ?? product.priceRange.minVariantPrice.amount,
            priceCurrency: variants[0]?.price.currencyCode ?? product.currencyCode,
            url,
          },
          sku: product.sku,
        };

  return <script type="application/ld+json">{jsonLd(schema)}</script>;
}
