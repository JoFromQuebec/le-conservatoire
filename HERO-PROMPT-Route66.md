# Prompt — Refonte du Hero « La dernière route »

> À coller dans Claude Code, à la racine du projet `le-conservatoire`. Lance d'abord en **Plan Mode** (`Shift+Tab`).

---

Utilise le skill **elite-web-harness**. On refait UNIQUEMENT le hero de la page d'accueil — le reste du site est bon, n'y touche pas.

**Contexte technique.** Next.js 16 + React 19 + Tailwind v4 ; **framer-motion + Lenis** pour le scroll ; **react-three-fiber / three / drei** déjà installés. ⚠️ Avant de coder, lis `AGENTS.md` et les guides dans `node_modules/next/dist/docs/` (cette version de Next a des changements cassants par rapport à tes connaissances). **`DESIGN.md` est la source de vérité visuelle.** N'utilise **PAS GSAP** (on garde framer-motion + Lenis, un seul moteur de scroll).

**Le problème.** Le hero actuel (`src/components/sections/home/Hero.tsx` + `HeroStage.tsx`) superpose une **vidéo d'orbite 360° en autoplay/loop** (`public/cars/360/porsche-550-spyder-james-dean.mp4`) : la **boucle se voit** et le défilement des frames est **saccadé** (la branche image-séquence avance via un `setInterval` à 110 ms ≈ 9 fps). On veut le **meilleur hero scroll possible** : fluide, sans couture, original, innovant.

**Concept créatif — « La dernière route ».** La Porsche 550 Spyder « Little Bastard » (carrosserie aluminium — la « lame d'argent » de notre récit) file sur une **highway désertique au crépuscule doré** (esprit Route 66 / la 466 de Cholame de la légende). Mythique, élégiaque, art déco « musée privé la nuit · noir & or ». **Pas de représentation de James Dean lui-même, aucune scène d'accident** : la voiture est l'héroïne ; la route, la poussière dorée et la lumière racontent le reste. Le scroll EST le voyage.

**Approche technique — évalue les 2 routes en Plan Mode, recommande, puis construis (je penche pour A) :**

**Route A — recommandée — séquence d'images sur `<canvas>`, scrubbée au scroll (technique « Apple ») :**
- Asset : un seul plan cinématique propre (~10–15 s, caméra verrouillée ou travelling latéral) généré via Higgsfield/Kling, exporté en **séquence d'images webp numérotées** (~180–300 frames, largeur ≤ 1600 px) dans `public/hero/route66/####.webp`. Ajoute `scripts/extract-hero-frames.mjs` (sharp/ffmpeg) qui découpe un mp4 source en frames webp.
- Rendu : précharge les frames **derrière le `Loader` existant** ; dessine la bonne frame sur un `<canvas>` dans une boucle `requestAnimationFrame`, avec **lissage par lerp** vers la frame cible ; mappe la progression `useScroll`/Lenis → index de frame.
- Pourquoi ça règle tout : **aucune boucle** (on n'avance qu'au scroll → zéro couture) et **zéro saccade** (frames préchargées + RAF + lerp ; plus de `setInterval`, plus de scrub de `currentTime` mp4).

**Route B — ultime/innovante — route infinie en temps réel (react-three-fiber) :**
- Scène WebGL : la Spyder (modèle **GLB** si tu en as un, sinon **billboard 2D haute qualité** depuis la webp existante, ombré dans la scène) sur une **highway procédurale infinie** — route, lignes, poteaux télégraphiques et sol défilent **sous** la voiture → sans couture par construction. Caméra + position du soleil pilotées par le scroll (`useFrame` lisant la progression Lenis). Mirage de chaleur, poussière volumétrique, god-rays (drei).
- Plus innovant et infiniment fluide, mais demande un modèle 3D (ou accepte l'hybride billboard).

**Chorégraphie du scroll.** Rends la section haute (~220 vh) avec le visuel `sticky top-0 h-[100svh]` ; la progression 0→1 pilote la séquence/caméra :
- **0.00–0.18 — Lever de rideau :** Spyder lointaine sur le ruban d'asphalte, mirage de chaleur ; le titre (`dict.hero.title`) se révèle (SplitText + l'orchestration page-load existante) ; halo de projecteur chaud.
- **0.18–0.50 — Approche :** caméra au ras du bitume, la voiture grandit ; poteaux + désert en **parallaxe** qui défilent ; la vitesse monte (léger motion-blur + soupçon d'aberration chromatique, grain accentué).
- **0.50–0.74 — Le passage (money shot) :** travelling le long du flanc argent, reflets du ciel doré ; une ligne en **Cormorant italique** (le `tagline` ou `pullQuote` de la voiture) traverse furtivement.
- **0.74–0.90 — Orbite :** la voiture ralentit, **orbite douce 360°** autour du Spyder (remplace le turntable saccadé — ici fluide).
- **0.90–1.00 — Vers l'éternité :** elle s'éloigne vers le soleil bas, la route s'étire à l'infini (le « long ruban » sans fin) ; CTA `MagneticButton` « Entrer dans la collection » + cue de scroll ; passe la main à `<Manifeste/>`.

**À conserver (ne pas casser) :** le H1 en texte réel (`SplitText`), le `MagneticButton`, l'eyebrow, le filigrane d'année, la parallaxe à la souris, le `GrainOverlay`, la `.vignette`, le `CustomCursor`, le `ScrollProgress`, la copie `dict.hero.*`. Garde `Car360Video.tsx` **intact** (il sert sur les fiches `/collection/[slug]`). Crée un nouveau composant (ex. `HeroDrive.tsx` / `RoadStage.tsx`) plutôt que de tout entasser dans `HeroStage.tsx`.

**Tokens & motion (respecter `DESIGN.md`) :** `bg-ink` (#16130F dominante), `text-cream`/`cream-soft`, `text-ocre`/`border-brass` (accent chaud unique), `font-display` (Bodoni Moda), `.label` (Oswald), specs en JetBrains Mono ; easings `EASE_EXPO`/`DUR` de `src/lib/motion.ts`. Accent de la voiture = **oxblood**.

**Garde-fous.** Mobile + `prefers-reduced-motion` → **image fixe cinématique** (poster prioritaire = LCP), pas de séquence lourde. Lazy-load/décodage, frames webp ≤ 1600 px. Conserver le **SSG** et le `schema.org` Museum. Accessibilité AA, focus laiton visibles, `alt` descriptifs. Cible **60 fps**, aucun layout shift.

**Méthode (effort élevé).**
1. Montre-moi d'abord la **direction de design + le plan technique (Route A vs B, avec ta reco)** en quelques points, et attends mon OK.
2. Implémente le hero.
3. **Auto-vérifie** (idéalement via un sous-agent) contre `DESIGN.md` : prends des captures à 0 / 25 / 50 / 75 / 100 % de scroll, vérifie la fluidité (pas de saute de frame), l'absence de couture, le fallback mobile, puis corrige les écarts. Termine en proposant 2–3 raffinements.

---

## Annexe — Brief pour générer le plan (Higgsfield / Kling)

Pour la Route A, génère un plan source propre, puis découpe-le en frames.

**Prompt image→vidéo (Higgsfield Seedance / Kling), ~10–15 s :**
> Cinematic tracking shot of a 1955 silver Porsche 550 Spyder driving along an empty desert highway at golden hour, low sun, long shadows, telephone poles and dry scrub flicking past, heat haze shimmer on the asphalt, fine dust trail, polished aluminium body catching warm light, locked smooth camera (side tracking then slow orbit as it slows), no driver visible, no on-screen text, photoreal, 35mm, shallow depth of field, warm amber & deep shadow palette, ultra-smooth motion, seamless. — éviter : logos, plaques « Route 66 » lisibles, visages, scène d'accident.

**Découpe en frames :** un `scripts/extract-hero-frames.mjs` (ffmpeg → webp via sharp) vers `public/hero/route66/0001.webp …`, largeur ≤ 1600 px, ~24–30 fps.

**Note récit :** la légende situe le drame sur la **Route 466 (Cholame, CA)**, pas la 66 — d'où une highway désertique archétypale plutôt qu'une signalétique « Route 66 » littérale (qui contredirait la fiche). À toi de trancher si tu veux assumer le mythe « Route 66 ».
