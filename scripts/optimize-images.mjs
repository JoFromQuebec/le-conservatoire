// Convertit public/cars/*.png en WebP optimisé (perf Lighthouse) puis supprime les PNG.
// Usage : node scripts/optimize-images.mjs
import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.resolve(__dirname, "..", "public", "cars");

const files = (await readdir(DIR)).filter((f) => f.endsWith(".png"));
if (files.length === 0) {
  console.log("Aucun PNG à optimiser.");
  process.exit(0);
}

let ok = 0;
for (const f of files) {
  const src = path.join(DIR, f);
  const out = path.join(DIR, f.replace(/\.png$/i, ".webp"));
  await sharp(src)
    .resize({ width: 2000, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  await unlink(src);
  ok++;
}
console.log(`✓ ${ok} image(s) converties en WebP.`);
