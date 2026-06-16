"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { CarImage } from "@/components/ui/CarImage";
import type { Car } from "@/data/types";

// La scène three.js n'est chargée qu'au clic (code-splitting, pas de SSR).
const Car3DScene = dynamic(() => import("./Car3DScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <span className="label animate-pulse-soft text-cream-soft">Chargement du modèle…</span>
    </div>
  ),
});

export function Car3DViewer({ car }: { car: Car }) {
  const [active, setActive] = useState(false);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-brass/20 bg-ink">
      {active ? (
        <>
          <Car3DScene accent={car.accent} />
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2">
            <span className="label rounded-full bg-ink/60 px-4 py-1.5 text-[0.6rem] text-cream-soft backdrop-blur-sm">
              Glissez pour tourner · molette pour zoomer
            </span>
          </div>
        </>
      ) : (
        <>
          <CarImage car={car} sizes="(max-width: 768px) 100vw, 50vw" />
          <button
            type="button"
            onClick={() => setActive(true)}
            data-cursor="Voir en 360°"
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/45 transition-colors hover:bg-ink/25"
            aria-label="Lancer la visionneuse 360°"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full border border-brass/60 bg-ink/40 text-ocre backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:bg-ocre group-hover:text-ink">
              360°
            </span>
            <span className="label text-cream-soft">Voir en 360°</span>
          </button>
        </>
      )}
    </div>
  );
}
