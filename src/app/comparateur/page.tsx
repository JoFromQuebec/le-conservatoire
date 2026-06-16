import type { Metadata } from "next";
import { cars } from "@/data/cars";
import { Comparateur } from "@/components/sections/Comparateur";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Comparateur",
  description: "Comparez les spécifications de deux ou trois chefs-d'œuvre côte à côte.",
  path: "/comparateur",
});

export default function ComparateurPage() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-[1200px] px-6 pb-32 pt-36 md:px-10 md:pt-48">
        <header className="mb-14">
          <Reveal className="mb-6 flex items-center gap-4" y={16}>
            <span className="h-px w-12 bg-ocre" />
            <span className="label text-ocre">Le banc d'essai</span>
          </Reveal>
          <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tight">
            <SplitText text="Comparateur" />
          </h1>
          <Reveal y={20} delay={0.1}>
            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-cream-soft/80">
              Mettez deux ou trois légendes face à face : moteur, puissance, rareté, valeur.
              Le duel des chefs-d'œuvre.
            </p>
          </Reveal>
        </header>

        <Comparateur cars={cars} />
      </div>
    </div>
  );
}
