"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Vrai 360° : vidéo d'orbite continue (fluide), pilotable au glisser (scrub),
 * rotation automatique au repos. Poster image en fallback reduce-motion.
 */
export function Car360Video({
  src,
  poster,
  name,
}: {
  src: string;
  poster: string;
  name: string;
}) {
  const vref = useRef<HTMLVideoElement>(null);
  const drag = useRef<{ x: number; t: number } | null>(null);
  const [reduce, setReduce] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const onDown = (e: React.PointerEvent) => {
    const v = vref.current;
    if (!v || !v.duration) return;
    drag.current = { x: e.clientX, t: v.currentTime };
    v.pause();
  };
  const onMove = (e: React.PointerEvent) => {
    const v = vref.current;
    if (!drag.current || !v || !v.duration) return;
    const w = v.clientWidth || 1;
    let nt = drag.current.t + ((e.clientX - drag.current.x) / w) * v.duration * 1.4;
    nt = ((nt % v.duration) + v.duration) % v.duration;
    v.currentTime = nt;
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    if (playing && !reduce) vref.current?.play().catch(() => {});
  };

  const toggle = () => {
    const v = vref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="relative aspect-video w-full select-none overflow-hidden rounded-sm border border-brass/20 bg-ink">
      <video
        ref={vref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay={!reduce}
        preload="metadata"
        data-cursor="Faire tourner"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        className="h-full w-full cursor-grab touch-none object-cover active:cursor-grabbing"
        aria-label={`${name} — vue 360°`}
      />

      <span className="pointer-events-none absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-brass/50 bg-ink/40 text-xs text-ocre backdrop-blur-sm">
        360°
      </span>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mettre en pause" : "Lancer la rotation"}
        className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-brass/40 bg-ink/50 text-cream-soft backdrop-blur-sm transition-colors hover:border-ocre hover:text-ocre"
      >
        {playing ? "❚❚" : "▶"}
      </button>

      <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="label rounded-full bg-ink/55 px-4 py-1.5 text-[0.6rem] text-cream-soft backdrop-blur-sm">
          Glissez pour faire tourner
        </span>
      </span>
    </div>
  );
}
