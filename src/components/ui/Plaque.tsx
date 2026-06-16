import { cn } from "@/lib/utils";

/**
 * Plaque de musée en laiton : nom, années, nombre d'exemplaires.
 * Typo condensée, comme un cartel d'exposition.
 */
export function Plaque({
  name,
  years,
  built,
  className,
}: {
  name: string;
  years: string;
  built?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "plate-brass relative inline-flex flex-col gap-0.5 px-4 py-2.5",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-1 border border-ink/15" aria-hidden />
      <span className="font-condensed text-[0.6rem] uppercase tracking-[0.3em] text-ink/70">
        {years}
      </span>
      <span className="font-display text-base leading-tight text-ink">{name}</span>
      {built && (
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-ink/70">
          {built}
        </span>
      )}
    </div>
  );
}
