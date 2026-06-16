// Assemble une boucle 360° : télécharge N segments vidéo (URLs en ordre de rotation)
// et les concatène en public/cars/360/<slug>.mp4 (sans audio, optimisé web).
// Usage : node scripts/assemble360.mjs <slug> <url1> <url2> ... <urlN>
import { writeFile, mkdir, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const [slug, ...urls] = process.argv.slice(2);
if (!slug || urls.length < 2) {
  console.error("usage: node scripts/assemble360.mjs <slug> <url1> <url2> ...");
  process.exit(1);
}

const tmp = path.join(ROOT, ".seg360");
const outDir = path.join(ROOT, "public", "cars", "360");
await mkdir(tmp, { recursive: true });
await mkdir(outDir, { recursive: true });

const files = [];
for (let i = 0; i < urls.length; i++) {
  const res = await fetch(urls[i]);
  if (!res.ok) {
    console.error(`✗ download ${i} HTTP ${res.status}`);
    process.exit(1);
  }
  const fp = path.join(tmp, `${slug}_${i}.mp4`);
  await writeFile(fp, Buffer.from(await res.arrayBuffer()));
  files.push(fp);
}

const inputs = files.flatMap((f) => ["-i", f]);
const filt = files.map((_, i) => `[${i}:v]`).join("") + `concat=n=${files.length}:v=1:a=0[v]`;
const out = path.join(outDir, `${slug}.mp4`);
const args = [
  "-y", "-loglevel", "error",
  ...inputs,
  "-filter_complex", filt,
  "-map", "[v]", "-an",
  "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-movflags", "+faststart",
  out,
];
const r = spawnSync("ffmpeg", args, { stdio: "inherit" });
await rm(tmp, { recursive: true, force: true });
console.log(r.status === 0 ? `✓ ${slug}.mp4 assemblé (${files.length} segments)` : `✗ ffmpeg a échoué pour ${slug}`);
