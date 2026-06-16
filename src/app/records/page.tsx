import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { RecordsRanking } from "@/components/sections/RecordsRanking";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: dict.nav.records,
  description: "Le classement des ventes records des automobiles les plus précieuses.",
  path: "/records",
});

export default function RecordsPage() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-[1100px] px-6 pb-32 pt-36 md:px-10 md:pt-48">
        <header className="mb-16">
          <Reveal className="mb-6 flex items-center gap-4" y={16}>
            <span className="h-px w-12 bg-ocre" />
            <span className="label text-ocre">{dict.records.eyebrow}</span>
          </Reveal>
          <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tight">
            <SplitText text="Le classement des trésors." />
          </h1>
          <Reveal y={20} delay={0.1}>
            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-cream-soft/80">
              Records d'enchères et estimations publiques, du plus vertigineux au
              légendaire. Les sommes sont indiquées en dollars américains, telles que
              rapportées ou estimées.
            </p>
          </Reveal>
        </header>

        <RecordsRanking cars={cars} />

        <p className="mt-10 font-mono text-xs uppercase tracking-widest text-[var(--fg-faint)]">
          Les pièces inestimables (La Voiture Noire, la Porsche de James Dean, les
          limousines de musée) ne figurent pas au classement chiffré.
        </p>
      </div>
    </div>
  );
}
