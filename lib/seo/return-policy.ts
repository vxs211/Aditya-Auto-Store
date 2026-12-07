import { shopConfig } from "@/lib/config";

const merchantReturnLink = `${shopConfig.site.url}/return-policy`;

// Mirrors /return-policy: returns accepted within 3 days of delivery.
export const returnPolicySchema = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  merchantReturnDays: 3,
  merchantReturnLink,
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
};

// Mirrors /return-policy: old model accessories cannot be returned; defects and transit damage are replaced.
export const oldModelReturnPolicySchema = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  merchantReturnLink,
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
};
