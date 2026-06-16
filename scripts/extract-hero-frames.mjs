// Extrait une séquence de frames webp depuis un clip vidéo, pour le hero
// « La dernière route » (Route A — rendu canvas piloté au scroll).
//
// Usage : node scripts/extract-hero-frames.mjs <chemin-clip.mp4> [nbFrames]
//   ex : node scripts/extract-hero-frames.mjs public/hero/source.mp4 200
//
// Sortie : public/hero/route66/frame-0001.webp … + manifest.json {count,width}.
// Ensuite, dans HeroDrive.tsx, dessiner ces frames (drawImage) au lieu de la
// scène procédurale `drawHero` — l'index de frame = progression scroll lissée.
//
// ⚠️ Le vrai clip « Spyder qui roule sur la 466 au couchant » n'existe pas
//    encore : tant qu'aucune frame n'est présente, HeroDrive affiche la scène
//    procédurale (route stylisée + Spyder détourée). Aucun blocage.
import { mkdir, rm, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SRC = process.argv[2];
// ~96 frames @ 1280px = scrub fluide + mémoire raisonnable (~350 Mo décodés).
// Plus de frames/plus grand = plus net mais risque de saturer la mémoire client.
const COUNT = Math.max(60, Math.min(240, Number(process.argv[3]) || 96));
const MAX_W = 1280;
const QUALITY = 74;

if (!SRC || !existsSync(SRC)) {
  console.error("usage : node scripts/extract-hero-frames.mjs <clip.mp4> [nbFrames]");
  console.error("  (clip introuvable — dépose le vrai plan puis relance)");
  process.exit(1);
}

const OUT = path.join(ROOT, "public", "hero", "route66");
const TMP = path.join(ROOT, ".hero-frames-tmp");

// Durée du clip (ffprobe) pour répartir les frames uniformément.
function probeDuration(file) {
  const r = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file],
    { encoding: "utf8" },
  );
  const d = parseFloat((r.stdout || "").trim());
  return Number.isFinite(d) && d > 0 ? d : null;
}

await rm(TMP, { recursive: true, force: true });
await mkdir(TMP, { recursive: true });
await mkdir(OUT, { recursive: true });

const dur = probeDuration(SRC);
const fps = dur ? COUNT / dur : 24;

console.log(`Extraction de ~${COUNT} frames (${dur ? dur.toFixed(1) + "s" : "durée inconnue"}, fps=${fps.toFixed(2)})…`);
const ff = spawnSync(
  "ffmpeg",
  ["-y", "-loglevel", "error", "-i", SRC, "-vf", `fps=${fps},scale=${MAX_W}:-2:flags=lanczos`, path.join(TMP, "f-%04d.png")],
  { stdio: "inherit" },
);
if (ff.status !== 0) {
  console.error("✗ ffmpeg a échoué");
  process.exit(1);
}

// PNG → WebP (sharp), renommées frame-####.webp.
const pngs = (await readdir(TMP)).filter((f) => f.endsWith(".png")).sort();
let n = 0;
for (const png of pngs) {
  n += 1;
  const idx = String(n).padStart(4, "0");
  await sharp(path.join(TMP, png))
    .webp({ quality: QUALITY })
    .toFile(path.join(OUT, `frame-${idx}.webp`));
}

const meta = await sharp(path.join(OUT, `frame-0001.webp`)).metadata();
await writeFile(
  path.join(OUT, "manifest.json"),
  JSON.stringify({ count: n, width: meta.width, height: meta.height }, null, 2),
);
await rm(TMP, { recursive: true, force: true });

console.log(`✓ ${n} frames → public/hero/route66/ (manifest.json écrit).`);
console.log("→ Branche leur rendu dans HeroDrive.tsx (drawImage) pour remplacer la scène procédurale.");
