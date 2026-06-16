"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useMotionValueEvent,
} from "framer-motion";
import { getCar } from "@/data/cars";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { dict } from "@/lib/i18n";
import { EASE_EXPO } from "@/lib/motion";
import { drawHero, drawFrames, type HeroAssets } from "./heroScene";

/**
 * « La dernière route » — hero piloté au scroll.
 * Desktop : scène canvas (route procédurale + Spyder photoréaliste compositée),
 * progression scroll lissée en rAF (60 fps, sans couture, sans boucle).
 * Mobile / prefers-reduced-motion : poster cinématique fixe (next/image, LCP).
 *
 * TODO (clip réel) : déposer le vrai plan « Spyder qui roule » et lancer
 * `node scripts/extract-hero-frames.mjs <clip.mp4>` → des frames webp dans
 * public/hero/route66/ ; brancher leur rendu dans la boucle ci-dessous
 * (drawImage des frames au lieu de drawHero) — l'API et la choré ne changent pas.
 */
export function HeroDrive() {
  const heroCar = getCar("porsche-550-spyder-james-dean");
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetP = useRef(0);
  const smoothP = useRef(0);
  const assetsRef = useRef<HeroAssets>({ front: null, face: null });
  // Séquence de frames du vrai clip (si présente) — sinon scène procédurale.
  const framesRef = useRef<HTMLImageElement[]>([]);
  const frameCountRef = useRef(0);
  const framesReadyRef = useRef(false);

  const reduce = useReducedMotion() ?? false;
  const [canvasMode, setCanvasMode] = useState(false);
  const [ctaReady, setCtaReady] = useState(false);

  // Progression 0→1 calculée nous-mêmes depuis la position de la section dans
  // le viewport (robuste : indépendant de la mesure interne de framer et des
  // unités svh, parfaitement synchrone avec Lenis). Mise à jour dans le rAF.
  const progress = useMotionValue(0);
  useMotionValueEvent(progress, "change", (v) => setCtaReady(v > 0.85));

  // Parallaxe souris (sur le canvas et le filigrane)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  const onMove = (e: React.MouseEvent) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set(((e.clientX - r.left) / r.width - 0.5) * 26);
    rawY.set(((e.clientY - r.top) / r.height - 0.5) * 16);
  };

  // Overlays chorégraphiés (progression 0→1)
  const introOpacity = useTransform(progress, [0, 0.18, 0.26], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.26], [0, -40]);
  const taglineOpacity = useTransform(progress, [0.5, 0.56, 0.7, 0.74], [0, 1, 1, 0]);
  const taglineY = useTransform(progress, [0.5, 0.74], [24, -24]);
  const ctaOpacity = useTransform(progress, [0.86, 0.93, 1], [0, 1, 1]);
  const ctaY = useTransform(progress, [0.86, 1], [30, 0]);
  const hintOpacity = useTransform(progress, [0, 0.05, 0.1], [1, 1, 0]);
  const yearScale = useTransform(progress, [0, 1], [1, 1.22]);
  const titleX = useTransform(mx, (v) => v * 0.3);

  // Mode rendu : canvas seulement sur grand écran + motion autorisé.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setCanvasMode(mq.matches && !reduce);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [reduce]);

  // Préchargement des cutouts (graceful : absents → silhouette procédurale).
  useEffect(() => {
    if (!canvasMode) return;
    const load = (src: string, key: keyof HeroAssets) => {
      const img = new window.Image();
      img.onload = () => {
        assetsRef.current[key] = img;
      };
      img.src = src;
    };
    load("/hero/car/front.webp", "front");
    load("/hero/car/face.webp", "face");
  }, [canvasMode]);

  // Précharge + décode TOUTES les frames du vrai clip (si manifeste présent).
  // Tant qu'elles ne sont pas prêtes, la scène procédurale tient lieu de placeholder.
  useEffect(() => {
    if (!canvasMode) return;
    let active = true;
    (async () => {
      const res = await fetch("/hero/route66/manifest.json", { cache: "force-cache" }).catch(
        () => null,
      );
      if (!res || !res.ok || !active) return;
      const data = (await res.json().catch(() => null)) as { count?: number } | null;
      const count = data?.count ?? 0;
      if (!count || !active) return;
      frameCountRef.current = count;
      const imgs: HTMLImageElement[] = new Array(count);
      const done = () => {
        // Bascule sur le vrai clip dès que la 1re frame est prête ; le reste se
        // remplit pendant le scroll (drawFrames retombe sur la frame la plus proche).
        if (!framesReadyRef.current && imgs[0] && imgs[0].complete) framesReadyRef.current = true;
      };
      for (let i = 0; i < count; i++) {
        const idx = String(i + 1).padStart(4, "0");
        const img = new window.Image();
        img.decoding = "async";
        img.onload = done;
        img.onerror = done;
        img.src = `/hero/route66/frame-${idx}.webp`;
        imgs[i] = img;
      }
      framesRef.current = imgs;
    })();
    return () => {
      active = false;
    };
  }, [canvasMode]);

  // Boucle de rendu canvas (continue : ambiance + lissage du scroll).
  useEffect(() => {
    if (!canvasMode) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cssW = 0;
    let cssH = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = stage.clientWidth;
      cssH = stage.clientHeight;
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    let raf = 0;
    let running = false;
    const loop = (now: number) => {
      const sec = sectionRef.current;
      if (sec) {
        const travel = sec.offsetHeight - window.innerHeight;
        const p =
          travel > 0
            ? Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / travel))
            : 0;
        progress.set(p);
        targetP.current = p;
      }
      const d = targetP.current - smoothP.current;
      smoothP.current += d * 0.12;
      if (Math.abs(d) < 0.0006) smoothP.current = targetP.current; // ferme la course (atteint 0 et 1)
      if (framesReadyRef.current && frameCountRef.current > 1) {
        drawFrames(ctx, smoothP.current, cssW, cssH, framesRef.current, frameCountRef.current);
      } else {
        drawHero(ctx, {
          p: smoothP.current,
          w: cssW,
          h: cssH,
          time: now,
          assets: assetsRef.current,
          reduce,
        });
      }
      if (running) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    // Suspend le rendu quand le hero n'est pas à l'écran (économie CPU/batterie).
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(stage);
    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [canvasMode]);

  // Copie du hero (eyebrow + titre + lede), définie une fois et montée dans
  // le wrapper canvas (fade au scroll) OU statique (mobile) — éviter le bug
  // de liaison framer quand un style passe de undefined à une MotionValue.
  const heroCopy = (
    <>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_EXPO, delay: 0.35 }}
        className="mb-7 flex items-center gap-4"
      >
        <span className="h-px w-12 bg-ocre" />
        <span className="label text-ocre">{dict.hero.eyebrow}</span>
      </motion.div>
      <motion.h1
        style={{ x: titleX }}
        className="max-w-4xl font-display text-[clamp(3rem,8.5vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.02em] text-balance text-cream"
      >
        <SplitText text={dict.hero.title} delay={0.5} stagger={0.06} />
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE_EXPO, delay: 1.15 }}
        className="mt-9 max-w-md font-serif text-lg leading-relaxed text-cream-soft/80"
      >
        {dict.hero.lede}
      </motion.p>
    </>
  );

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      className="relative bg-ink"
      style={{ height: canvasMode ? "220svh" : "100svh", minHeight: canvasMode ? 1200 : 640 }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100svh] w-full overflow-hidden"
      >
        {/* — Fond — */}
        {canvasMode ? (
          <motion.div style={{ x: mx, y: my }} className="absolute inset-0 scale-105">
            <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />
          </motion.div>
        ) : (
          // Repli cinématique (mobile / reduce-motion) — poster = LCP
          <div className="absolute inset-0">
            {heroCar && (
              <Image
                src={heroCar.image}
                alt={heroCar.name}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
          </div>
        )}

        {/* Voiles de lisibilité + halo + vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 32%, rgba(200,150,42,0.16), transparent 70%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/55 via-transparent to-ink/85" />
        <div className="vignette pointer-events-none absolute inset-0" />

        {/* Filigrane d'année */}
        <motion.div
          style={{ scale: yearScale, x: mx, y: my }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="font-display text-[26vw] font-medium italic leading-none text-cream/[0.04]">
            1955
          </span>
        </motion.div>

        {/* — Overlays texte — */}
        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1500px] flex-col justify-center px-6 md:px-10">
          {/* Rideau d'ouverture (fade au scroll en mode canvas) */}
          {canvasMode ? (
            <motion.div style={{ opacity: introOpacity, y: introY }}>{heroCopy}</motion.div>
          ) : (
            <div>{heroCopy}</div>
          )}

          {/* Money-shot : une ligne Cormorant le long du flanc */}
          {canvasMode && heroCar?.pullQuote && (
            <motion.p
              style={{ opacity: taglineOpacity, y: taglineY }}
              className="pointer-events-none absolute inset-x-6 top-[22%] mx-auto max-w-3xl text-center font-accent text-2xl italic leading-snug text-cream md:inset-x-10 md:text-4xl"
            >
              « {heroCar.pullQuote} »
            </motion.p>
          )}

          {/* CTA final (arrivée) — monté distinctement pour lier la MotionValue */}
          {canvasMode ? (
            <motion.div
              style={{ opacity: ctaOpacity, y: ctaY }}
              aria-hidden={!ctaReady}
              className={`absolute bottom-[16%] left-1/2 flex -translate-x-1/2 flex-col items-center gap-5 ${
                ctaReady ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <MagneticButton href="/collection" dataCursor={dict.nav.explore} variant="solid">
                {dict.hero.cta}
                <span aria-hidden>→</span>
              </MagneticButton>
            </motion.div>
          ) : (
            <div className="pointer-events-auto mt-11 flex flex-wrap items-center gap-6">
              <MagneticButton href="/collection" dataCursor={dict.nav.explore} variant="solid">
                {dict.hero.cta}
                <span aria-hidden>→</span>
              </MagneticButton>
            </div>
          )}
        </div>

        {/* Indice de scroll */}
        {canvasMode && (
          <motion.div
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
          >
            <span className="label text-[0.6rem] text-cream-soft/60">{dict.hero.scroll}</span>
            <span className="relative h-10 w-px overflow-hidden bg-cream/20">
              <motion.span
                className="absolute inset-x-0 top-0 h-4 bg-ocre"
                animate={{ y: [-16, 40] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
