"use client";

import { useGarage } from "@/lib/garage";
import { cn } from "@/lib/utils";

/**
 * Cœur d'ajout rapide « à mon garage » posé sur une carte voiture.
 * Rendu en frère du <Link> (jamais à l'intérieur d'un <a>) pour rester du HTML valide.
 */
export function GarageHeart({ slug, name }: { slug: string; name: string }) {
  const { map, setStatus } = useGarage();
  const status = map[slug];
  const active = Boolean(status);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStatus(slug, active ? null : "owned");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={active}
      aria-label={
        active ? `Retirer ${name} de mon garage` : `Ajouter ${name} à mon garage`
      }
      title={active ? "Dans mon garage" : "Ajouter à mon garage"}
      data-cursor=" "
      className={cn(
        "absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border text-sm leading-none backdrop-blur-sm transition-colors",
        active
          ? "border-ocre bg-ocre/90 text-ink"
          : "border-cream/30 bg-ink/40 text-cream-soft opacity-100 hover:border-ocre hover:text-ocre md:opacity-0 md:focus-visible:opacity-100 md:group-hover:opacity-100",
      )}
    >
      <span aria-hidden>{active ? "♥" : "♡"}</span>
    </button>
  );
}
