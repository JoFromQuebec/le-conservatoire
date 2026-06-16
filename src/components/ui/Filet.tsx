import { cn } from "@/lib/utils";

/** Filet fin laiton, avec libellé centré optionnel (séparateur éditorial). */
export function Filet({
  label,
  double,
  className,
}: {
  label?: string;
  double?: boolean;
  className?: string;
}) {
  if (label) {
    return (
      <div className={cn("flex items-center gap-5", className)}>
        <span className="hairline flex-1" />
        <span className="label whitespace-nowrap text-[var(--fg-muted)]">{label}</span>
        <span className="hairline flex-1" />
      </div>
    );
  }
  return <hr className={cn(double ? "hairline-double" : "hairline", className)} />;
}
