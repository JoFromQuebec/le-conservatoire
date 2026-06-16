import type { Metadata } from "next";
import { MonGarage } from "@/components/garage/MonGarage";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Mon Garage",
  description: "Les voitures de ta collection — celles que tu as, et celles que tu as déjà eues.",
  // Page personnelle (état local) : pas d'indexation.
  robots: { index: false, follow: false },
  alternates: { canonical: "/mon-garage" },
};

export default function MonGaragePage() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <div className="mx-auto max-w-[1500px] px-6 pb-32 pt-36 md:px-10 md:pt-44">
        <header className="mb-14 border-b border-[var(--line)] pb-12">
          <Reveal className="mb-5 flex items-center gap-4" y={16}>
            <span className="h-px w-12 bg-ocre" />
            <span className="label text-ocre">Ta collection</span>
          </Reveal>
          <h1 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tight">
            Mon Garage
          </h1>
          <Reveal y={20} delay={0.1}>
            <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-cream-soft/80">
              Les voitures que tu as, et celles que tu as déjà eues. Marque-les avec le{" "}
              <span aria-hidden>♥</span>, elles t&rsquo;attendent ici.
            </p>
          </Reveal>
        </header>

        <MonGarage />
      </div>
    </div>
  );
}
