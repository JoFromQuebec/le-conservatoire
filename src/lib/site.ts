import { cars, getCar } from "@/data/cars";
import type { Car } from "@/data/types";

/**
 * URL de production du site (source unique). À définir via la variable
 * d'environnement NEXT_PUBLIC_SITE_URL au déploiement ; sinon repli ci-dessous.
 * ⚠️ Remplace le repli par ton vrai domaine quand il est choisi.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://le-conservatoire.ca";

/** Les six légendes mises en vedette sur l'accueil (récits les plus puissants). */
export const LEGEND_SLUGS = [
  "porsche-550-spyder-james-dean",
  "la-voiture-noire",
  "ford-mustang-bullitt-mcqueen",
  "mercedes-300slr-uhlenhaut-coupe",
  "shelby-cobra-csx2000",
  "ferrari-250-gto",
];

export const legends: Car[] = LEGEND_SLUGS.map((s) => getCar(s)).filter(
  (c): c is Car => Boolean(c),
);

/** Voitures marquées vedettes (⭐ / 🏆). */
export const featuredCars: Car[] = cars.filter((c) => c.featured);

/** Sélection « pellicule » pour la galerie horizontale de l'accueil. */
const GALLERY_EXTRA = [
  "jaguar-e-type-serie-1",
  "lamborghini-miura-p400",
  "mercedes-300sl-gullwing",
  "bugatti-type-57sc-atlantic",
];
export const galleryCars: Car[] = (() => {
  const seen = new Set<string>();
  const out: Car[] = [];
  for (const c of [...legends, ...featuredCars]) {
    if (!seen.has(c.slug)) {
      seen.add(c.slug);
      out.push(c);
    }
  }
  for (const s of GALLERY_EXTRA) {
    const c = getCar(s);
    if (c && !seen.has(c.slug)) {
      seen.add(c.slug);
      out.push(c);
    }
  }
  return out;
})();

/** Chiffres-records pour le bandeau de l'accueil. */
export function siteStats() {
  const mostExpensive = cars.reduce(
    (m, c) => ((c.valueUSDM ?? 0) > (m.valueUSDM ?? 0) ? c : m),
    cars[0],
  );
  const disappeared = cars.filter((c) => c.status === "disparue").length;
  const uniques = cars.filter((c) => c.built === 1).length;
  return {
    mostExpensiveValue: mostExpensive.valueUSDM ?? 0,
    mostExpensiveName: mostExpensive.shortName,
    disappeared,
    uniques,
    total: cars.length,
  };
}
