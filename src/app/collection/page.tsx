import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { CollectionExplorer } from "@/components/sections/CollectionExplorer";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: dict.collection.title,
  description: dict.collection.lede,
  path: "/collection",
});

export default function CollectionPage() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-[1500px] px-6 pb-32 pt-36 md:px-10 md:pt-44">
        <header className="mb-14 border-b border-[var(--line)] pb-12">
          <Reveal className="mb-5 flex items-center gap-4" y={16}>
            <span className="h-px w-12 bg-ocre" />
            <span className="label text-ocre">36 chefs-d'œuvre · 1930 — 1970</span>
          </Reveal>
          <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tight">
            <SplitText text={dict.collection.title} />
          </h1>
          <Reveal y={20} delay={0.1}>
            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-cream-soft/80">
              {dict.collection.lede}
            </p>
          </Reveal>
        </header>

        <CollectionExplorer cars={cars} />
      </div>
    </div>
  );
}
