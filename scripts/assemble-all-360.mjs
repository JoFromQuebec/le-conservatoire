// Auto-assemble les boucles 360° de toutes les voitures dont les 4 segments sont présents
// dans une sortie show_generations (type video). Mappe chaque segment -> voiture+ordre via
// l'image de DÉBUT (reference_images[0]). Concatène en public/cars/360/<slug>.mp4.
// Usage : node scripts/assemble-all-360.mjs <chemin-json>
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const FILE = process.argv[2];
if (!FILE) { console.error("usage: node scripts/assemble-all-360.mjs <json>"); process.exit(1); }

// cardinal start-frame job id -> { slug, order(0..3) }
const CARD = {
  // porsche
  "e24c9b13-8e71-4048-9add-d5d78edf058b": ["porsche-550-spyder-james-dean", 0],
  "9a4ef5ba-dec1-40c5-8275-7bec948f6af5": ["porsche-550-spyder-james-dean", 1],
  "0659e8ec-d04a-4cb0-a9ae-efe1101a69fc": ["porsche-550-spyder-james-dean", 2],
  "0e2ad9ce-7fac-4890-bb19-bec51bce6d33": ["porsche-550-spyder-james-dean", 3],
  // la-voiture-noire
  "81c6efac-2a4b-44da-a786-92ef7cf64151": ["la-voiture-noire", 0],
  "8509bdd5-ac6e-4976-80dc-d587efd1716e": ["la-voiture-noire", 1],
  "ad68a330-daee-49e9-aecf-01bb8b321f46": ["la-voiture-noire", 2],
  "909af201-0991-4578-a2f8-515d98d2ec4a": ["la-voiture-noire", 3],
  // shelby-cobra-csx2000
  "d22657fd-222d-4b4b-96f0-9710ce5d13e9": ["shelby-cobra-csx2000", 0],
  "8ef9558a-c5d8-40f4-b230-15fe95b4b0d5": ["shelby-cobra-csx2000", 1],
  "1ff9e0df-fe57-4bc0-8031-0e0f2b54d6fa": ["shelby-cobra-csx2000", 2],
  "accbb1e6-c253-472e-abdd-32b9a04525ce": ["shelby-cobra-csx2000", 3],
  // ford-mustang-bullitt-mcqueen
  "25c1663e-122c-44fc-a2bc-08ab855ce951": ["ford-mustang-bullitt-mcqueen", 0],
  "243517ba-ac61-4624-97bd-29dbe184c931": ["ford-mustang-bullitt-mcqueen", 1],
  "580b047e-935e-4c5a-83a7-2129e6f48a3d": ["ford-mustang-bullitt-mcqueen", 2],
  "8811818d-c1b6-472d-9353-e024ed917d9f": ["ford-mustang-bullitt-mcqueen", 3],
  // mercedes-300slr-uhlenhaut-coupe
  "69c5e70b-07cd-4f7f-a881-478222eda7f2": ["mercedes-300slr-uhlenhaut-coupe", 0],
  "aa182980-59eb-4f54-8950-7946b5b1518a": ["mercedes-300slr-uhlenhaut-coupe", 1],
  "6e3cc989-76ba-4bf1-b1f1-e66ec59aed9e": ["mercedes-300slr-uhlenhaut-coupe", 2],
  "b38b4c86-b5a5-4142-a0a6-177a53e56e24": ["mercedes-300slr-uhlenhaut-coupe", 3],
  // ferrari-250-gto
  "350704e8-7211-414f-976b-ee09cde556e4": ["ferrari-250-gto", 0],
  "fdb95784-8170-4ef2-b688-2af57ac6c6a2": ["ferrari-250-gto", 1],
  "acdff37f-86fb-463c-ba00-da86ee87eda9": ["ferrari-250-gto", 2],
  "6efd77db-f56a-4dc1-9d47-bd14e764ddd1": ["ferrari-250-gto", 3],
};

const d = JSON.parse(await readFile(FILE, "utf8"));
const bySlug = {};
for (const it of d.items || []) {
  if (it.type !== "video" || it.status !== "completed") continue;
  const start =
    it.params?.medias?.find((m) => m.role === "start_image")?.data?.id ||
    it.params?.reference_images?.[0];
  const card = CARD[start];
  if (!card) continue;
  const [slug, order] = card;
  const url = it.results?.rawUrl;
  if (!url) continue;
  bySlug[slug] = bySlug[slug] || {};
  if (bySlug[slug][order] == null) bySlug[slug][order] = url; // garde le plus récent (liste desc)
}

const tmp = path.join(ROOT, ".seg360");
const outDir = path.join(ROOT, "public", "cars", "360");
await mkdir(outDir, { recursive: true });

for (const [slug, segs] of Object.entries(bySlug)) {
  const orders = [0, 1, 2, 3];
  if (!orders.every((o) => segs[o])) {
    console.log(`… ${slug}: ${Object.keys(segs).length}/4 segments — ignoré`);
    continue;
  }
  await rm(tmp, { recursive: true, force: true });
  await mkdir(tmp, { recursive: true });
  const files = [];
  for (const o of orders) {
    const res = await fetch(segs[o]);
    const fp = path.join(tmp, `${o}.mp4`);
    await writeFile(fp, Buffer.from(await res.arrayBuffer()));
    files.push(fp);
  }
  const inputs = files.flatMap((f) => ["-i", f]);
  const filt = files.map((_, i) => `[${i}:v]`).join("") + `concat=n=4:v=1:a=0[v]`;
  const out = path.join(outDir, `${slug}.mp4`);
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", filt, "-map", "[v]", "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-movflags", "+faststart", out], { stdio: "inherit" });
  console.log(r.status === 0 ? `✓ ${slug}.mp4` : `✗ ${slug} ffmpeg failed`);
}
await rm(tmp, { recursive: true, force: true });
console.log("Terminé.");
