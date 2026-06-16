"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Vrai 360° photoréaliste : séquence de vues de la voiture qu'on fait pivoter
 * au glisser (drag). Rotation automatique au repos, préchargement des images.
 */
export function Car360Viewer({ frames, name }: { frames: string[]; name: string }) {
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ready, setReady] = useState(0);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const n = frames.length;

  // Préchargement
  useEffect(() => {
    let live = true;
    let done = 0;
    frames.forEach((src) => {
      const img = new window.Image();
      img.onload = () => {
        if (live) {
          done += 1;
          setReady(done);
        }
      };
      img.src = src;
    });
    return () => {
      live = false;
    };
  }, [frames]);

  // Rotation automatique
  useEffect(() => {
    if (!auto || n === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % n), 130);
    return () => window.clearInterval(id);
  }, [auto, n]);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, start: idx };
    setAuto(false);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const step = Math.round((e.clientX - drag.current.x) / 16);
    setIdx((((drag.current.start - step) % n) + n) % n); // glisser à droite → tourne
  };
  const end = () => {
    drag.current = null;
  };

  return (
    <div className="relative aspect-[3/2] w-full select-none overflow-hidden rounded-sm border border-brass/20 bg-ink">
      <div
        className="absolute inset-0 touch-none cursor-grab active:cursor-grabbing"
        data-cursor="Tourner"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={end}
        onPointerLeave={end}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frames[idx]}
          alt={`${name} — vue 360° ${idx + 1} sur ${n}`}
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
        />
      </div>

      {/* Voile + chargement */}
      {ready < n && (
        <div className="absolute inset-0 grid place-items-center bg-ink/50">
          <span className="label animate-pulse-soft text-cream-soft">
            Chargement du 360° · {ready}/{n}
          </span>
        </div>
      )}

      {/* Badge */}
      <span className="pointer-events-none absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-brass/50 bg-ink/40 text-xs text-ocre backdrop-blur-sm">
        360°
      </span>

      {/* Lecture / pause */}
      <button
        type="button"
        onClick={() => setAuto((a) => !a)}
        aria-label={auto ? "Arrêter la rotation" : "Lancer la rotation"}
        className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full border border-brass/40 bg-ink/50 text-cream-soft backdrop-blur-sm transition-colors hover:border-ocre hover:text-ocre"
      >
        {auto ? "❚❚" : "▶"}
      </button>

      {/* Indice */}
      <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
        <span className="label rounded-full bg-ink/55 px-4 py-1.5 text-[0.6rem] text-cream-soft backdrop-blur-sm">
          Glissez pour faire tourner
        </span>
      </span>

      {/* Pastilles de position */}
      <div className="pointer-events-none absolute bottom-4 left-4 flex gap-1.5">
        {frames.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 w-1 rounded-full transition-colors",
              i === idx ? "bg-ocre" : "bg-cream/25",
            )}
          />
        ))}
      </div>
    </div>
  );
}
