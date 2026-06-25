export const CURRENCY = "GHS";

/** Format a number or numeric string as Ghana cedis. */
export function money(value: number | string): string {
  const n = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: CURRENCY,
    minimumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
}

/** Resolve a (possibly relative) media path coming from Django to an absolute URL. */
export function mediaUrl(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http")) return path;
  const base = process.env.NEXT_PUBLIC_MEDIA_URL ?? "";
  return `${base}${path}`;
}
