import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

/** En-tête de section éditoriale : numéro, eyebrow, titre display, sous-titre. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  number,
  align = "left",
  split = false,
  className,
  titleClassName,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  number?: string;
  align?: "left" | "center";
  split?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {(eyebrow || number) && (
        <Reveal className="flex items-center gap-4" y={20}>
          {number && (
            <span className="numeral text-3xl text-brass/60">{number}</span>
          )}
          {eyebrow && <span className="label text-ocre">{eyebrow}</span>}
        </Reveal>
      )}

      <h2
        className={cn(
          "font-display text-[clamp(2.2rem,5.5vw,5rem)] leading-[1.02] tracking-tight text-balance text-[var(--fg)]",
          titleClassName,
        )}
      >
        {split ? (
          <SplitText text={title} />
        ) : (
          <Reveal y={28}>{title}</Reveal>
        )}
      </h2>

      {subtitle && (
        <Reveal y={20} delay={0.1}>
          <p
            className={cn(
              "max-w-2xl font-serif text-lg leading-relaxed text-[var(--fg-muted)]",
              align === "center" && "mx-auto",
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
