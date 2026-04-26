/** Build E.164-style WhatsApp number from country code + local digits. */
export function combineE164(country: string, local: string): string | null {
  const trimmed = local.replace(/\s/g, "");
  if (!trimmed) return null;
  if (country === "other") {
    if (!/^\+\d{8,16}$/.test(trimmed)) return null;
    return trimmed;
  }
  const digits = trimmed.replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length < 6 || digits.length > 15) return null;
  return `${country}${digits}`;
}
