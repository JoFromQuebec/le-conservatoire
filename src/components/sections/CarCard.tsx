"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { CarImage } from "@/components/ui/CarImage";
import { PastilleHistoire } from "@/components/ui/PastilleHistoire";
import { GarageHeart } from "@/components/garage/GarageHeart";
import type { Car } from "@/data/types";
import { cn } from "@/lib/utils";
import { accentColor } from "@/lib/taxonomy";

/** Carte voiture : tilt 3D au survol, zoom doux, révélation des specs. */
export function CarCard({ car, className }: { car: Car; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 16 });
  const sry = useSpring(ry, { stiffness: 150, damping: 16 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 9);
    rx.set(-py * 9);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div className={cn("group relative block [perspective:1100px]", className)}>
      <Link
        ref={ref}
        href={`/collection/${car.slug}`}
        onMouseMove={onMove}
        onMouseLeave={reset}
        data-cursor="Découvrir"
        className="block"
      >
      <motion.div
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] overflow-hidden rounded-sm border border-brass/15 bg-ink shadow-[var(--shadow-plate)]"
      >
        {/* Visuel */}
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
          <CarImage
            car={car}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 340px"
          />
        </div>

        {/* Dégradé bas */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

        {/* Rangée haute */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <PastilleHistoire type={car.storyType} size="sm" />
          <span className="flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-wider text-cream-soft/70">
            <span aria-hidden>{car.flag}</span>
            {car.rarityLabel}
          </span>
        </div>

        {/* Bas : identité */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="font-condensed text-[0.62rem] uppercase tracking-[0.28em] text-brass-bright">
            {car.maker} · {car.years}
          </span>
          <h3 className="mt-1 font-display text-2xl leading-tight text-cream">
            {car.shortName}
          </h3>
          <span
            className="mt-2 block h-px w-10 transition-all duration-500 group-hover:w-20"
            style={{ background: accentColor(car.accent) }}
          />

          {/* Révélation specs au survol */}
          <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 group-hover:grid-rows-[1fr] group-hover:opacity-100">
            <div className="overflow-hidden">
              <div className="mt-3 flex items-center gap-4 font-mono text-[0.66rem] text-cream-soft/80">
                <span>{car.power}</span>
                <span className="h-3 w-px bg-brass/40" />
                <span>{car.topSpeed}</span>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs text-ocre">
                Découvrir <span aria-hidden>→</span>
              </span>
            </div>
          </div>
        </div>
      </motion.div>
      </Link>
      <GarageHeart slug={car.slug} name={car.shortName} />
    </div>
  );
}
