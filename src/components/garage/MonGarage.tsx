"use client";

import { cars } from "@/data/cars";
import type { Car } from "@/data/types";
import { CarCard } from "@/components/sections/CarCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useGarage } from "@/lib/garage";

function Room({ title, subtitle, list }: { title: string; subtitle: string; list: Car[] }) {
  if (list.length === 0) return null;
  return (
    <section className="mb-16">
      <div className="mb-8 flex items-end gap-4 border-b border-brass/15 pb-5">
        <div className="flex-1">
          <span className="label text-ocre">{title}</span>
          <p className="mt-1 font-serif text-sm text-cream-soft/70">{subtitle}</p>
        </div>
        <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
          {list.length} voiture{list.length > 1 ? "s" : ""}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {list.map((c) => (
          <CarCard key={c.slug} car={c} />
        ))}
      </div>
    </section>
  );
}

export function MonGarage() {
  const { map, ready } = useGarage();

  // On attend la lecture du localStorage pour éviter un flash de « vide ».
  if (!ready) return <div className="min-h-[40vh]" />;

  const owned = cars.filter((c) => map[c.slug] === "owned");
  const past = cars.filter((c) => map[c.slug] === "past");

  if (owned.length + past.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="font-accent text-2xl italic text-cream-soft/80 md:text-3xl">
          Ton garage est encore vide.
        </p>
        <p className="mx-auto mt-4 max-w-md font-serif leading-relaxed text-cream-soft/70">
          Sur chaque voiture, touche le <span aria-hidden>♥</span> pour ajouter celles que
          tu as — ou que tu as déjà eues. Elles se rangeront ici.
        </p>
        <div className="mt-8 flex justify-center">
          <MagneticButton href="/collection" variant="solid" dataCursor="Explorer">
            Explorer la collection <span aria-hidden>→</span>
          </MagneticButton>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Room
        title="Possédées"
        subtitle="Les voitures que tu as dans ton garage."
        list={owned}
      />
      <Room
        title="Déjà eues"
        subtitle="Celles qui sont passées entre tes mains."
        list={past}
      />
    </div>
  );
}
