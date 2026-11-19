/** Escape HTML parser control characters before embedding JSON in a script tag. */
export function serializeJsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
