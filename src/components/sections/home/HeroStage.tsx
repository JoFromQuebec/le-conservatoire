"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Toile de fond du hero.
 * - `video` (vrai 360° fluide) : autoplay/loop sur desktop, image poster sur mobile/reduce-motion.
 * - sinon `frames` : plateau tournant image-séquence (auto + scroll + drag) sur desktop.
 * - sinon `fallback` : image fixe.
 */
export function HeroStage({
  video,
  frames = [],
  fallback,
  alt,
}: {
  video?: string;
  frames?: string[];
  fallback: string;
  alt: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const scrollP = useRef(0);
  const auto = useRef(0);
  const drag = useRef<{ x: number; start: number } | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollP.current = v;
  });

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setInteractive(ok);
    if (!video) frames.forEach((src) => {
      const im = new window.Image();
      im.src = src;
    });
  }, [frames, video]);

  // Plateau image-séquence (si pas de vidéo)
  useEffect(() => {
    if (video || !interactive || frames.length === 0) return;
    const N = frames.length;
    const id = window.setInterval(() => {
      if (scrollP.current >= 1) return;
      if (!drag.current) auto.current += 1;
      const sp = Math.round(scrollP.current * N * 2);
      setIdx((((auto.current + sp) % N) + N) % N);
    }, 110);
    return () => window.clearInterval(id);
  }, [interactive, frames.length, video]);

  // — Branche VIDÉO (vrai 360°) —
  if (video) {
    return (
      <div ref={ref} className="absolute inset-0">
        {/* Poster = LCP : next/image prioritaire (préchargé, AVIF/WebP, fetchpriority high) */}
        <Image
          src={fallback}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* La vidéo d'orbite se superpose une fois la page interactive (desktop) */}
        {interactive && (
          <video
            src={video}
            poster={fallback}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  // — Branche IMAGE-SÉQUENCE —
  const onDown = (e: React.PointerEvent) => {
    if (!interactive) return;
    drag.current = { x: e.clientX, start: idx };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const N = frames.length;
    const step = Math.round((e.clientX - drag.current.x) / 14);
    setIdx((((drag.current.start - step) % N) + N) % N);
  };
  const onUp = () => {
    drag.current = null;
  };

  const src = interactive && frames.length ? frames[idx] : fallback;
  return (
    <div
      ref={ref}
      className="absolute inset-0"
      data-cursor={interactive && frames.length ? "Faire tourner" : undefined}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      style={{ cursor: interactive && frames.length ? "grab" : "default" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} draggable={false} className="pointer-events-none h-full w-full object-cover" />
    </div>
  );
}
