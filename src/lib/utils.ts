/** Concatène des classes conditionnelles sans dépendance externe. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Formate un nombre en français (Québec) : 1 400 → "1 400". */
export function fmtNumber(n: number): string {
  return new Intl.NumberFormat("fr-CA").format(n);
}

/** Formate une valeur d'enchère en millions de dollars. */
export function fmtMillions(m: number): string {
  if (m >= 1000) return `${(m / 1000).toFixed(m % 1000 === 0 ? 0 : 1)} G$`;
  return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)} M$`;
}

/** Borne une valeur entre min et max. */
export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Map une valeur d'un intervalle vers un autre. */
export function mapRange(v: number, a1: number, a2: number, b1: number, b2: number): number {
  return b1 + ((v - a1) * (b2 - b1)) / (a2 - a1);
}

/** Slugifie une chaîne (retire les accents). */
export function slugify(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
