// Logo files in /public/brand/manufacturers, keyed by the brand collection handle.
const BRAND_LOGOS: Partial<Record<string, string>> = {
  "bajaj-chetak-accessories": "bajaj",
  honda: "honda",
  "suzuki-accessories": "suzuki",
  "tvs-accessories": "tvs",
  "yamaha-accessories": "yamaha",
};

export function brandLogoSrc(handle: string) {
  const logo = BRAND_LOGOS[handle];
  return logo ? `/brand/manufacturers/${logo}.svg` : undefined;
}
