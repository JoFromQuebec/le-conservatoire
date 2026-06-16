import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { ChronologieTimeline, type ChronoEntry } from "@/components/sections/ChronologieTimeline";
import type { Era } from "@/data/types";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: dict.nav.chronologie,
  description: "1930–1970 : le siècle où l'automobile est devenue un art.",
  path: "/chronologie",
});

const EVENTS: { year: number; label: string; era: Era }[] = [
  { year: 1933, label: "L'Art déco atteint son apogée.", era: "1930s" },
  { year: 1939, label: "La Seconde Guerre mondiale referme l'Europe.", era: "1930s" },
  { year: 1947, label: "L'après-guerre relance le rêve américain.", era: "1940s" },
  { year: 1959, label: "Le Mans, sommet absolu de l'endurance.", era: "1950s" },
  { year: 1969, label: "Les Swinging Sixties referment l'âge d'or.", era: "1960s" },
];

const ERA_ORDER: Era[] = ["1930s", "1940s", "1950s", "1960s"];

export default function ChronologiePage() {
  const entries: ChronoEntry[] = [
    ...cars.map((c) => ({
      kind: "car" as const,
      year: c.yearStart,
      slug: c.slug,
      name: c.shortName,
      tagline: c.tagline,
      storyType: c.storyType,
      flag: c.flag,
      era: c.era,
    })),
    ...EVENTS.map((e) => ({ kind: "event" as const, ...e })),
  ].sort((a, b) => a.year - b.year || (a.kind === "event" ? -1 : 1));

  const byEra = ERA_ORDER.map((era) => ({
    era,
    items: entries.filter((e) => e.era === era),
  })).filter((g) => g.items.length);

  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-[1100px] px-6 pb-32 pt-36 md:px-10 md:pt-48">
        <header className="mb-20">
          <Reveal className="mb-6 flex items-center gap-4" y={16}>
            <span className="h-px w-12 bg-ocre" />
            <span className="label text-ocre">{dict.timeline.eyebrow}</span>
          </Reveal>
          <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-none tracking-tight">
            <SplitText text="1930 — 1970" />
          </h1>
          <Reveal y={20} delay={0.1}>
            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-cream-soft/80">
              {dict.timeline.subtitle} Quarante années jalonnées de chefs-d'œuvre, de
              destins et de victoires.
            </p>
          </Reveal>
        </header>

        <ChronologieTimeline groups={byEra} />
      </div>
    </div>
  );
}
