# Le Conservatoire

**Musée numérique éditorial des automobiles les plus rares et légendaires jamais construites entre 1930 et 1970.**

Ce n'est pas un site de vente : c'est une expérience immersive de prestige, à mi-chemin entre le catalogue d'un musée d'art, une revue d'horlogerie et un film. Quatre mots d'ordre : **Rareté. Élégance. Émotion. Récit.**

---

## Stack technique

- **Next.js 16** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** (tokens via `@theme` dans `globals.css`)
- **framer-motion** (animations : reveals, parallax, stagger, scroll-linked, `AnimatePresence`, `layout`)
- **Lenis** (smooth-scroll inertiel)
- **three / @react-three/fiber / @react-three/drei** (installés pour la future visionneuse 3D)
- Polices auto-hébergées via `next/font` (Playfair Display, Cormorant Garamond, Oswald, JetBrains Mono, Lora, Inter)

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3030
npm run build    # build de production (génère les 36 fiches en SSG)
npm start
```

## Déploiement (Netlify)

Le site est prêt pour **Netlify** (runtime Next.js officiel, `netlify.toml` fourni) :

1. Pousser le dépôt sur GitHub/GitLab et « Import from Git » sur Netlify (ou glisser-déposer après `npm run build`).
2. Netlify lit `netlify.toml` : commande `npm run build`, Node 20, plugin `@netlify/plugin-nextjs` (auto-installé). Il gère le SSG, les routes serveur (images Open Graph) et l'optimiseur `next/image`.
3. **Après le 1er déploiement**, définir la variable d'environnement **`NEXT_PUBLIC_SITE_URL`** = `https://<ton-domaine>` (Site settings → Environment) pour que les canoniques, le `sitemap.xml` et les images Open Graph pointent au bon endroit, puis redéployer.

## Architecture

```
src/
├── app/
│   ├── layout.tsx            # polices, métadonnées, chrome global (nav, curseur, grain, footer)
│   ├── page.tsx              # ACCUEIL : loader, hero, manifeste, légendes, records, timeline, galerie
│   ├── globals.css           # tokens de design (@theme), textures, layers base/components
│   ├── not-found.tsx         # 404 thématisé (« voiture disparue »)
│   ├── collection/
│   │   ├── page.tsx          # grille filtrable + recherche + tri
│   │   └── [slug]/page.tsx   # FICHE voiture (récit, specs, rareté, chronologie, liées)
│   ├── chronologie/page.tsx  # timeline verticale 1930–1970
│   ├── records/page.tsx      # classement animé des ventes records
│   ├── comparateur/page.tsx  # comparateur de specs 2–3 voitures
│   ├── manifeste/page.tsx    # philosophie & critères du musée
│   ├── sitemap.ts            # sitemap.xml (toutes les routes + 36 fiches)
│   └── robots.ts             # robots.txt
├── components/
│   ├── chrome/               # Navbar, MenuOverlay, Footer, CustomCursor, GrainOverlay, ScrollProgress, ThemeToggle
│   ├── viewer/               # visionneuse 360° React Three Fiber (chargée à la demande)
│   ├── providers/            # SmoothScroll (Lenis)
│   ├── ui/                   # design system : Reveal, SplitText, MagneticButton, Counter, Plaque,
│   │                         #   CartoucheSpecs, PastilleHistoire, Filet, CarPlate, SectionHeading
│   └── sections/             # CarCard, CollectionExplorer, RecordsRanking, home/*
├── lib/
│   ├── motion.ts             # easings signature + variants framer-motion
│   ├── taxonomy.ts           # accents de couleur, métadonnées des types d'histoire/statuts/époques
│   ├── i18n.ts               # dictionnaire clé/valeur (fr ; structure prête pour l'anglais)
│   ├── site.ts               # légendes vedettes, stats, sélection galerie
│   └── utils.ts              # helpers (cn, formatage, slug)
└── data/
    ├── types.ts              # interface `Car` (source de vérité du modèle)
    ├── cars.ts               # ⚠️ GÉNÉRÉ — les 36 voitures
    └── _gen/*.json           # un fichier JSON par voiture (source rédactionnelle)
scripts/
└── build-cars.mjs            # compile _gen/*.json → cars.ts (tri + voitures liées)
```

## Ajouter ou modifier une voiture

Les données vivent dans `src/data/_gen/<slug>.json` (un fichier par voiture), compilés en `src/data/cars.ts`.

1. Créer/éditer `src/data/_gen/<slug>.json` en respectant l'interface **`Car`** (`src/data/types.ts`) :
   identité, specs, `value`/`valueUSDM`, `rarity`, `status`, `people`, `storyType`, `accent`,
   `tagline`, `pullQuote`, `story` (paragraphes séparés par `\n\n`), `facts`.
2. Régénérer :
   ```bash
   node scripts/build-cars.mjs
   ```
   (recalcule le tri par époque et les `relatedSlugs`).

## Les images des voitures

Chaque voiture possède **4 photographies réalistes** dans `public/cars/` (générées par IA, ambiance
« showroom de musée » unifiée) : `<slug>.webp` (3/4 avant), `<slug>-2.webp` (arrière 3/4),
`<slug>-3.webp` (profil), `<slug>-4.webp` (face / vue de l'avant). Les angles secondaires sont générés
en **image-to-image** (référence = la photo de face) pour garantir la même voiture. La galerie est
ordonnée en **parcours visuel autour de la voiture** : 3/4 avant → profil → arrière 3/4 → face
(ordre fixé dans `scripts/build-cars.mjs`, tableau `gallery = [3, 2, 4]`). Le composant
**`CarImage`** (`components/ui/CarImage.tsx`) les affiche partout via `next/image`, avec **repli
automatique** sur la plaque SVG `CarPlate` si une image manque ; la **galerie de fiche** + lightbox
parcourt les 4 angles.

Pour remplacer une voiture par une **vraie photographie d'archive** :

1. Déposer le fichier sous `public/cars/<slug>.png` (même nom de slug).
2. Relancer `node scripts/build-cars.mjs` (le champ `image` est renseigné selon la présence du fichier).
3. Pour des photos hébergées en externe, les hôtes `images.unsplash.com` / `plus.unsplash.com` sont déjà
   autorisés dans `next.config.ts` (ajoutez-y vos domaines au besoin).

## Direction artistique

« Vintage rétro authentique » : encre/charbon, crème parchemin, laiton, ocre patinée, oxblood, British
Racing Green, bleu acier. Mode sombre chaud par défaut + variante claire « papier » (bascule animée via
`ThemeToggle`). Grain argentique, vignettage, texture papier, filets laiton, plaques de musée, curseur
personnalisé. Tous les tokens sont centralisés dans `globals.css` (`@theme`) et `lib/`.

## Accessibilité & performance

- `prefers-reduced-motion` respecté (Lenis, parallax et grain désactivés).
- Curseur custom uniquement sur pointeur fin ; le curseur natif reste si le JS échoue.
- Focus clavier visibles (laiton), `alt`/`aria` sur éléments interactifs, sémantique HTML.
- Polices auto-hébergées (`next/font`), images AVIF/WebP, SSG des 36 fiches.
- Données structurées `schema.org` (`Museum` sur l'accueil, `Vehicle` sur les fiches).

## Fait

- ✅ **Hero « La dernière route »** (`components/sections/home/HeroDrive.tsx` + `heroScene.ts`) — **vrai clip hyper-réaliste** de la Porsche 550 Spyder « 130 » qui roule sur la Route 66 au crépuscule doré (généré via Seedance), **scrubé au scroll** : 96 frames webp (`public/hero/route66/`) dessinées sur `<canvas>` (cover-fit + crossfade) avec progression auto-mesurée + lissage lerp → 60 fps, sans couture ni boucle ; overlays chorégraphiés (titre → citation → CTA). Repli si clip absent : scène procédurale (route stylisée + Spyder détourée `public/hero/car/*.webp`). Mobile / `prefers-reduced-motion` : poster fixe (LCP). Régénérer/changer le clip : `node scripts/extract-hero-frames.mjs <clip.mp4>`.
- ✅ **108 photographies réalistes** — 3 angles par voiture (face, arrière 3/4, profil), ambiance showroom unifiée, angles secondaires en **image-to-image** (même voiture exacte). Affichées via `CarImage` avec repli SVG.
- ✅ **Galerie immersive 4 vues + lightbox** clavier dans chaque fiche (`components/sections/FicheGallery.tsx`), angles ordonnés en parcours visuel (3/4 avant → profil → arrière 3/4 → face).
- ✅ **Section « Les Légendes » en scroll-storytelling** (`components/sections/home/Legendes.tsx`) : visuel **épinglé** (sticky, plein écran) qui zoome lentement au scroll pendant que le récit défile à côté, révélations échelonnées, numérotation éditoriale, côtés alternés ; empilé et sans épinglage sur mobile.
- ✅ **Images Open Graph** dédiées (next/og) : carte générale + carte par voiture (nom, accent, tagline).
- ✅ **Images optimisées en WebP** (~100 Ko, `scripts/optimize-images.mjs`) + **placeholder flou** au chargement. `next.config` : optimiseur next/image en production, service direct en dev.
- ✅ **Transitions de page** (`app/template.tsx`).
- ✅ **Vrai 360° fluide** sur les 6 voitures vedettes : **vidéo d'orbite continue** générée par IA (Higgsfield Seedance 2.0), faite de **4 segments image-to-video entre les 4 angles cardinaux réels** (avant→côté→arrière→côté) **concaténés** en une boucle 16 s (`scripts/assemble360.mjs` / `assemble-all-360.mjs`, ffmpeg). Lecture auto + **scrub au glisser** (`components/viewer/Car360Video.tsx`), poster image en fallback `reduce-motion`. Vidéos dans `public/cars/360/<slug>.mp4` (~2 Mo). Les **30 autres voitures** affichent un état soigné **« Visite 360° en préparation · Bientôt disponible »** (`components/viewer/Car360Soon.tsx`) au lieu d'une fausse rotation.
- ✅ **« Mon Garage »** (`/mon-garage`) — marque les voitures **possédées / déjà eues** (♥ sur chaque carte, contrôle sur la fiche), sauvegarde locale (`localStorage`, `lib/garage.ts`), page perso groupée. Les répliques exactes comptent.
- ✅ **Comparateur** 2–3 voitures (`/comparateur`), **Visite au hasard** (nav), **easter egg Konami** (klaxon + phares).
- ✅ `sitemap.xml` + `robots.txt`, données structurées `schema.org`.

## Reste à faire (prochaine itération)

- Étendre la **vidéo 360°** aux 30 autres voitures (actuellement « en préparation » via `Car360Soon`) — même pipeline 4 segments Seedance que les vedettes.
- Étendre la passe **scroll-storytelling** aux pages internes (Collection, Chronologie, Records, fiches). L'accueil est fait : Légendes (visuel épinglé), Records (« registre du mythe »), Chronologie (ligne qui se trace + événements qui s'allument au scroll), Galerie pellicule (scroll horizontal).
- Angles supplémentaires (intérieur/cockpit, détails moteur) pour des galeries encore plus riches.
- **Anglais** (i18n : structure clé/valeur déjà en place dans `lib/i18n.ts`).
- Passe Lighthouse finale.

## Outils de la Phase 0

- **MCP Magic (21st.dev)** ajouté à la config utilisateur (`~/.claude.json`) — actif après redémarrage de Claude Code.
- Skill **ui-ux-pro-max** cloné dans `.claude/skills/` (son moteur de recherche est en Python, non installé sur cette machine — les CSV restent consultables manuellement).
