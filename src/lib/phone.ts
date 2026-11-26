/**
 * tel: href for a free-text CMS phone field. Uses only the first number when
 * the field lists several ("… / …", "…, …") and drops extensions ("loc. 12"),
 * so digits from different numbers are never merged. Null if nothing dialable.
 */
export function toTelHref(phone: string): string | null {
  const first = phone.split(/[\/,;]|\b(?:loc|local|ext|extension)\b/i)[0];
  const digits = first.replace(/[^\d+]/g, "");
  return digits.replace(/\D/g, "").length >= 7 ? `tel:${digits}` : null;
}
