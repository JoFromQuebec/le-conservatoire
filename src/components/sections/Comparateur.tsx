"use client";

import { useState } from "react";
import Link from "next/link";
import { CarImage } from "@/components/ui/CarImage";
import { PastilleHistoire } from "@/components/ui/PastilleHistoire";
import type { Car } from "@/data/types";
import { STATUS_META } from "@/lib/taxonomy";
import { cn } from "@/lib/utils";

const ROWS: { label: string; get: (c: Car) => string | undefined }[] = [
  { label: "Constructeur", get: (c) => c.maker },
  { label: "Pays", get: (c) => c.country },
  { label: "Années", get: (c) => c.years },
  { label: "Exemplaires", get: (c) => c.rarityLabel },
  { label: "Moteur", get: (c) => c.engine },
  { label: "Puissance", get: (c) => c.power },
  { label: "Vitesse de pointe", get: (c) => c.topSpeed },
  { label: "0–100 km/h", get: (c) => c.acceleration },
  { label: "Poids", get: (c) => c.weight },
  { label: "Transmission", get: (c) => c.transmission },
  { label: "Valeur", get: (c) => c.value },
  { label: "Statut", get: (c) => STATUS_META[c.status].label },
];

export function Comparateur({ cars }: { cars: Car[] }) {
  const [slots, setSlots] = useState<(string | null)[]>([
    "ferrari-250-gto",
    "mercedes-300slr-uhlenhaut-coupe",
    "porsche-550-spyder-james-dean",
  ]);

  const setSlot = (i: number, slug: string) => {
    setSlots((s) => s.map((v, j) => (j === i ? (slug || null) : v)));
  };

  const selected = slots.map((s) => (s ? cars.find((c) => c.slug === s) ?? null : null));

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse">
        <thead>
          <tr>
            <th className="w-40 align-bottom" />
            {selected.map((car, i) => (
              <th key={i} className="border-b border-[var(--line)] p-3 align-bottom">
                <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-sm border border-brass/15">
                  {car ? (
                    <Link href={`/collection/${car.slug}`} data-cursor="Découvrir">
                      <CarImage car={car} sizes="(max-width: 768px) 50vw, 360px" />
                      <span className="absolute left-2 top-2">
                        <PastilleHistoire type={car.storyType} size="sm" />
                      </span>
                    </Link>
                  ) : (
                    <div className="grid h-full place-items-center text-[var(--fg-faint)]">
                      <span className="text-4xl">+</span>
                    </div>
                  )}
                </div>
                {car && (
                  <p className="mb-2 text-left font-display text-lg leading-tight text-[var(--fg)]">
                    {car.shortName}
                  </p>
                )}
                <select
                  value={slots[i] ?? ""}
                  onChange={(e) => setSlot(i, e.target.value)}
                  aria-label={`Choisir la voiture ${i + 1}`}
                  className="w-full rounded-sm border border-[var(--line-strong)] bg-[var(--bg)] px-2 py-1.5 font-sans text-xs text-[var(--fg)] outline-none focus:border-ocre"
                >
                  <option value="">— Choisir une voiture —</option>
                  {cars.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.shortName} ({c.years})
                    </option>
                  ))}
                </select>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, ri) => (
            <tr key={row.label} className={ri % 2 ? "bg-[var(--bg-elevated)]/30" : ""}>
              <th className="border-b border-[var(--line)] p-3 text-left align-top">
                <span className="font-condensed text-[0.62rem] uppercase tracking-[0.22em] text-[var(--fg-faint)]">
                  {row.label}
                </span>
              </th>
              {selected.map((car, i) => (
                <td
                  key={i}
                  className={cn(
                    "border-b border-[var(--line)] p-3 align-top font-mono text-sm text-[var(--fg)]",
                    row.label === "Valeur" && "text-ocre",
                  )}
                >
                  {car ? row.get(car) ?? "—" : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
