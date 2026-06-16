// Récolte les vues "studio turntable" depuis une sortie show_generations (JSON).
// Mappe chaque vue à son n° de frame via le texte "VIEW:" du prompt, et télécharge
// <slug>-t1.png … <slug>-t8.png (slug déduit de l'image de référence).
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "..", "public", "cars");
const FILE = process.argv[2];
if (!FILE) {
  console.error("Usage: node scripts/harvest-turntable.mjs <chemin-json>");
  process.exit(1);
}

const heroMap = {
  "eea98e14-f445-40a1-a3bb-5ba9b19571b1": "ferrari-250-gto",
  "b6504df6-bd85-44e6-bf63-30b4f1801001": "bugatti-type-57sc-atlantic",
  "2268792e-3a62-4fcd-9912-bdd6451d5c61": "la-voiture-noire",
  "60a4f4bf-eeb3-4229-bc9f-89672a0813d8": "mercedes-540k-special-roadster",
  "f9aa837c-dafb-49a1-92c2-b210bb8f45a1": "alfa-romeo-8c-2900b",
  "9912a0a8-c0ea-4c51-8509-caccc3a179ef": "bugatti-type-41-royale",
  "1b4d11cd-55fa-4bdf-bae2-5bd6a45622ac": "duesenberg-ssj",
  "b6d52515-690c-421a-a552-766a989c87b6": "duesenberg-sj-mormon-meteor",
  "c2adacfc-f82e-4e7c-97c0-29fc13b7b14f": "cord-812-supercharged",
  "93318c38-d5c9-4d4f-ae0d-e0c164a0c51c": "talbot-lago-t150c-teardrop",
  "3e654fd8-3043-4cc2-bb6e-b5abff13bfed": "hispano-suiza-dubonnet-xenia",
  "03ff348a-6309-47ef-bac7-92c4b38d8c0c": "rolls-royce-round-door-jonckheere",
  "7b9c0228-0b1f-4221-a75c-9c6a28b3e33d": "ford-v8-model-40-bonnie-clyde",
  "e4f6fa38-86bb-46a8-b51c-8ef9267da14f": "buick-y-job",
  "e5412866-926f-4d01-a030-399efb4fb83b": "tucker-48-torpedo",
  "0d1c73c5-cb6b-43e6-92ae-eba7a70a3495": "mercedes-300sl-gullwing",
  "d274d1f7-8b9a-421a-a097-665b140f9ca6": "jaguar-d-type",
  "03b29ffa-f28f-4a04-bba6-f11353ce4f8e": "porsche-550-spyder-james-dean",
  "afea0049-0419-44ef-80bf-e698985f27a0": "jaguar-xkss-steve-mcqueen",
  "2fad3205-7805-4855-8d8b-91571bbe8a89": "ferrari-250-testa-rossa",
  "0f10cf4a-1f0e-40e3-888e-40a7767654f9": "aston-martin-dbr1",
  "471091bf-d3b6-4880-a8e2-26df60c79a35": "mercedes-300slr-uhlenhaut-coupe",
  "1d5c1989-60ea-48de-bc95-4ba9de89e191": "cadillac-fleetwood-elvis",
  "086b12dd-466a-4767-97b8-d6a40ea5ca49": "shelby-cobra-csx2000",
  "da4bbeac-367d-4e2e-9c08-9d83d8b87672": "ferrari-250-gt-california-spider-swb",
  "4909c0a7-70a7-426d-90f5-9527e112f824": "aston-martin-db4-gt-zagato",
  "bf302fb6-7533-404c-a11f-f47b10be8f63": "shelby-cobra-daytona-coupe",
  "92715aa1-4e98-4bf4-866f-4134924f2cf9": "aston-martin-db5-goldfinger",
  "11d93e9f-91c1-4eba-b441-9ce70bbe6d84": "jaguar-e-type-serie-1",
  "8ae8027d-a0be-4eec-9693-b8f0043aced4": "lamborghini-miura-p400",
  "69d335cc-7fe5-4071-ab42-ed0041d043ad": "ford-gt40",
  "1ac36c61-e006-456f-bc6b-a7d5ba9f56fe": "ford-mustang-bullitt-mcqueen",
  "c3b1d021-d0d9-4e51-977e-3e24b1e32144": "ferrari-275-gtb4-nart-spider",
  "866ef862-bb8d-4f51-9788-71d6335059f6": "ferrari-275-gtb4",
  "633b6623-6fce-44d3-8732-d8ddd2e552e7": "lincoln-continental-ss-100-x-jfk",
  "2d61dd59-fc2f-4525-be46-f5d985e58c25": "porsche-917k",
};

// Mappe un texte de vue -> n° de frame (1..8) autour de la voiture
function frameOf(prompt) {
  if (prompt.includes("head-on")) return 1;
  if (prompt.includes("left front corner")) return 2;
  if (prompt.includes("left side profile")) return 3;
  if (prompt.includes("left rear corner")) return 4;
  if (prompt.includes("directly behind")) return 5;
  if (prompt.includes("right rear corner")) return 6;
  if (prompt.includes("right side profile")) return 7;
  if (prompt.includes("right front corner")) return 8;
  return null;
}

const data = JSON.parse(await readFile(FILE, "utf8"));
const items = data.items || [];
const seen = new Set();
let n = 0;

for (const it of items) {
  if (it.status !== "completed") continue;
  const prompt = it.params?.prompt || "";
  if (!prompt.includes("studio turntable")) continue;
  const ref = it.params?.reference_images?.[0] || it.params?.input_images?.[0]?.id;
  const slug = heroMap[ref];
  const frame = frameOf(prompt);
  if (!slug || !frame) continue;
  const key = `${slug}-t${frame}`;
  if (seen.has(key)) continue; // garde la plus récente
  const url = it.results?.rawUrl;
  if (!url) continue;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`✗ ${key} HTTP ${res.status}`);
    continue;
  }
  await writeFile(path.join(OUT, `${key}.png`), Buffer.from(await res.arrayBuffer()));
  seen.add(key);
  n++;
}

console.log(`✓ ${n} vues turntable téléchargées.`);
// Récapitulatif par voiture
const bySlug = {};
for (const k of seen) {
  const slug = k.replace(/-t\d+$/, "");
  bySlug[slug] = (bySlug[slug] || 0) + 1;
}
for (const [slug, c] of Object.entries(bySlug)) console.log(`  ${slug}: ${c}/8`);
