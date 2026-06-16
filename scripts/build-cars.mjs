// Compile src/data/_gen/*.json -> src/data/cars.ts (source unique de vérité).
// Usage : node scripts/build-cars.mjs
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const GEN = path.join(ROOT, "src", "data", "_gen");
const PUBLIC_CARS = path.join(ROOT, "public", "cars");
const OUT = path.join(ROOT, "src", "data", "cars.ts");

const ERA_ORDER = ["1930s", "1940s", "1950s", "1960s", "1970s"];
const REQUIRED = ["slug", "name", "story", "engine", "value", "storyType", "era", "tagline", "facts"];

const files = (await readdir(GEN)).filter((f) => f.endsWith(".json"));
const cars = [];

for (const f of files) {
  const raw = await readFile(path.join(GEN, f), "utf8");
  let obj;
  try {
    obj = JSON.parse(raw);
  } catch (e) {
    throw new Error(`JSON invalide dans ${f} : ${e.message}`);
  }
  for (const k of REQUIRED) {
    if (!(k in obj)) throw new Error(`Champ requis manquant « ${k} » dans ${f}`);
  }
  // Photo d'archive (WebP de préférence, sinon PNG), sinon plaque SVG (repli).
  const pick = (base) => {
    if (existsSync(path.join(PUBLIC_CARS, `${base}.webp`))) return `/cars/${base}.webp`;
    if (existsSync(path.join(PUBLIC_CARS, `${base}.png`))) return `/cars/${base}.png`;
    return "";
  };
  obj.image = pick(obj.slug);
  // Galerie en ordre visuel « tour de la voiture » : 3/4 avant (image) → profil (-3)
  // → 3/4 arrière (-2) → face (-4). On ajoute après l'image (front 3/4).
  obj.gallery = [3, 2, 4].map((n) => pick(`${obj.slug}-${n}`)).filter(Boolean);
  // Séquence 360° : <slug>-t1 … <slug>-t12 si présentes.
  obj.turntable = Array.from({ length: 12 }, (_, i) => pick(`${obj.slug}-t${i + 1}`)).filter(Boolean);
  // Vidéo d'orbite 360° fluide : public/cars/360/<slug>.mp4
  if (existsSync(path.join(PUBLIC_CARS, "360", `${obj.slug}.mp4`))) {
    obj.video360 = `/cars/360/${obj.slug}.mp4`;
  }
  cars.push(obj);
}

// Tri : époque -> année -> nom
cars.sort((a, b) => {
  const e = ERA_ORDER.indexOf(a.era) - ERA_ORDER.indexOf(b.era);
  if (e) return e;
  if (a.yearStart !== b.yearStart) return a.yearStart - b.yearStart;
  return a.name.localeCompare(b.name, "fr");
});

// Voitures liées : même type d'histoire > célébrité partagée > époque > constructeur
const score = (a, b) => {
  let s = 0;
  if (a.storyType === b.storyType) s += 3;
  if ((a.people || []).some((p) => (b.people || []).includes(p))) s += 4;
  if (a.era === b.era) s += 2;
  if (a.maker === b.maker) s += 2;
  return s;
};
for (const c of cars) {
  c.relatedSlugs = cars
    .filter((o) => o.slug !== c.slug)
    .map((o) => ({ slug: o.slug, s: score(c, o) }))
    .sort((x, y) => y.s - x.s)
    .slice(0, 3)
    .map((o) => o.slug);
}

const body = `// ⚠️ Fichier GÉNÉRÉ par scripts/build-cars.mjs depuis src/data/_gen/*.json.
// Source unique de vérité du répertoire (${cars.length} voitures).
// Pour ajouter / modifier une voiture : éditer le JSON dans _gen puis relancer
//   node scripts/build-cars.mjs
// Les champs \`image\` et \`gallery\` sont des espaces réservés. // REMPLACER par photos officielles.
import type { Car } from "./types";

export const cars: Car[] = ${JSON.stringify(cars, null, 2)};

export function getCar(slug: string): Car | undefined {
  return cars.find((c) => c.slug === slug);
}

export const makers: string[] = Array.from(new Set(cars.map((c) => c.maker))).sort((a, b) =>
  a.localeCompare(b, "fr"),
);

export const countries: string[] = Array.from(new Set(cars.map((c) => c.country))).sort((a, b) =>
  a.localeCompare(b, "fr"),
);
`;

await writeFile(OUT, body, "utf8");
console.log(`✓ cars.ts généré — ${cars.length} voitures.`);
