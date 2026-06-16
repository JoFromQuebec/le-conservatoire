import { cn } from "@/lib/utils";

export type Spec = { label: string; value?: string | null };

/**
 * Cartouche d'ingénieur : grille de spécifications en typo monospace,
 * séparée par des filets fins, comme un cartouche de plan technique.
 */
export function CartoucheSpecs({
  specs,
  className,
}: {
  specs: Spec[];
  className?: string;
}) {
  const rows = specs.filter((s) => s.value);
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2",
        className,
      )}
    >
      {rows.map((s) => (
        <div
          key={s.label}
          className="flex flex-col gap-1 bg-[var(--bg)] px-5 py-4"
        >
          <dt className="font-condensed text-[0.62rem] uppercase tracking-[0.25em] text-[var(--fg-faint)]">
            {s.label}
          </dt>
          <dd className="font-mono text-sm text-[var(--fg)]">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
