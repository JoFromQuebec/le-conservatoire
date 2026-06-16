import type { StoryType } from "@/data/types";
import { STORY_META } from "@/lib/taxonomy";
import { cn } from "@/lib/utils";

/** Pastille « type d'histoire » (Célébrité, Cinéma, Mystère, Tragédie…). */
export function PastilleHistoire({
  type,
  size = "md",
  className,
}: {
  type: StoryType;
  size?: "sm" | "md";
  className?: string;
}) {
  const meta = STORY_META[type];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-brass/40 bg-ink/40 font-condensed uppercase tracking-[0.18em] text-brass-bright backdrop-blur-sm",
        size === "sm" ? "px-2.5 py-0.5 text-[0.6rem]" : "px-3 py-1 text-[0.68rem]",
        className,
      )}
    >
      <span aria-hidden className="text-[0.85em] leading-none">
        {meta.icon}
      </span>
      {meta.label}
    </span>
  );
}
