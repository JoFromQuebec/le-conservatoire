"use client";

import { useGarage, GARAGE_LABELS, type GarageStatus } from "@/lib/garage";
import { cn } from "@/lib/utils";

/** Contrôle complet « Mon garage » pour la fiche : Possédée / Déjà eue / aucun. */
export function GarageControl({ slug, name }: { slug: string; name: string }) {
  const { map, setStatus } = useGarage();
  const status = map[slug] ?? null;

  const Option = ({ value }: { value: GarageStatus }) => (
    <button
      type="button"
      onClick={() => setStatus(slug, status === value ? null : value)}
      aria-pressed={status === value}
      aria-label={`${GARAGE_LABELS[value]} — ${name}`}
      className={cn(
        "rounded-full border px-4 py-2 font-condensed text-xs uppercase tracking-[0.18em] transition-colors",
        status === value
          ? "border-ocre bg-ocre text-ink"
          : "border-[var(--line-strong)] text-[var(--fg-muted)] hover:border-ocre hover:text-ocre",
      )}
    >
      <span aria-hidden className="mr-1.5">
        {status === value ? "♥" : "♡"}
      </span>
      {GARAGE_LABELS[value]}
    </button>
  );

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="label text-[var(--fg-faint)]">Mon garage</span>
      <Option value="owned" />
      <Option value="past" />
    </div>
  );
}
