// Escapes "<" so data can never close the surrounding <script> tag.
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
