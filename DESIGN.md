# DESIGN.md — Le Conservatoire

Source de vérité de la direction artistique. Toute nouvelle section doit la respecter.

## Concept
**« Le musée privé, la nuit »** — on entre après la fermeture ; une lampe s'allume sur un
chef-d'œuvre qui tourne sur son plateau. Luxe **noir & or**, **art déco**, éditorial
cinématographique. Érudit mais sensuel, jamais « catalogue froid ». Français (Québec).

Mots d'ordre : **Rareté · Élégance · Émotion · Récit.**

## Palette (tokens `@theme` dans `src/app/globals.css`)
- **Encre** `#16130F` — couleur **dominante** (fonds).
- **Crème** `#F2E8D5` / `cream-soft #E7DABF` — texte sur sombre.
- **Laiton** `#B08D57` + **Ocre** `#C8962A` — **accent chaud unique** (le projecteur, les filets).
- **Oxblood** `#5C1A1B` — ponctuation dramatique.
- **Racing** `#1B3A2F`, **Steel** `#22323C` — accents froids, sélectifs par voiture.
- Variante claire « papier » (crème + encre + sépia) pour sections éditoriales.

Règle d'or : **1 dominante (encre) + 1 accent chaud (ocre/laiton)**. Jamais de palette uniforme,
jamais de dégradé violet/bleu sur blanc.

## Typographie
| Rôle | Police | Usage |
|---|---|---|
| Display | **Bodoni Moda** (Didone, fort contraste) | titres, wordmark, grands chiffres |
| Condensé | **Oswald** | cartels/labels en MAJ. espacées (`.label`) |
| Mono | **JetBrains Mono** | specs (cartouche d'ingénieur) |
| Corps | **Lora** | récits éditoriaux |
| Accent | **Cormorant** italique | citations / pull-quotes |
| UI | **Inter** | navigation, boutons |

Contrastes de graisse **extrêmes**, sauts de taille **3×+**, interlignage serré sur les titres
(`clamp` 2.6rem → 9rem), `text-balance` sur les titres. Bannir Inter/Roboto/Arial pour le display.

## Motion
- Easings : `EASE_EXPO [0.16,1,0.3,1]` (révélations), `EASE_INOUT [0.83,0,0.17,1]` (sections).
  Durées 0,6–1,2 s. Voir `src/lib/motion.ts`.
- **framer-motion + Lenis** (smooth-scroll). **Pas de GSAP** (éviter deux moteurs de scroll concurrents).
- **1 page-load orchestré** par page (reveals échelonnés) ; reveals masqués au scroll ; parallaxe
  multi-couches ; compteurs count-up ; barre de progression. `prefers-reduced-motion` respecté.
- **Moment fort — HERO « La dernière route »** : la Porsche 550 Spyder argent file sur une highway
  désertique au crépuscule doré ; **le scroll EST le voyage** (section ~220svh, visuel sticky). Un
  **vrai clip hyper-réaliste** (Seedance, Spyder qui roule sur la Route 66) est **scrubé au scroll** :
  séquence de frames webp dessinées sur `<canvas>` (cover-fit + **crossfade** entre frames voisines) avec
  **progression auto-mesurée** + lissage **lerp** → 60 fps, **sans couture ni boucle**. Repli si le clip
  est absent : scène procédurale (route stylisée + Spyder détourée). Code : `HeroDrive.tsx` + `heroScene.ts` ;
  pipeline du clip : `scripts/extract-hero-frames.mjs`. Mobile / `prefers-reduced-motion` : **poster fixe (LCP)**.
- **360° des fiches** (vedettes) : **vidéo d'orbite** (`public/cars/360/<slug>.mp4`, `Car360Video`) ;
  les autres voitures affichent « 360 en préparation » (`Car360Soon`).

## Atmosphère & ornement
Grain argentique (~4 %), vignettage, **halo de projecteur** chaud, guilloché discret, **filets
laiton** (hairline), plaques de musée / cartels, **séparateurs façon plaque rivetée**, coins art déco,
numérotation de chapitres (01 — 02 …). Curseur custom (point + halo).

## Layout & espacement
`max-w` 1400–1600 px, sections **respirantes** (`py` 24–40), **negative space généreux**, asymétrie,
grille éditoriale (pas de « 3 cartes identiques » génériques), coins nets, doubles filets.

## Garde-fous
Mobile-first (3D/360 → image fixe), lazy-load médias, images **WebP**, contraste AA/AAA,
focus visibles laiton, `alt` descriptifs, SSG, données structurées `schema.org`.
