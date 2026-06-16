import type { Metadata } from "next";
import { SplitText } from "@/components/ui/SplitText";
import { Reveal } from "@/components/ui/Reveal";
import { Filet } from "@/components/ui/Filet";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { dict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: dict.nav.manifeste,
  description: dict.manifeste.title,
  path: "/manifeste",
});

const CRITERES = [
  {
    n: "01",
    t: "La rareté",
    d: "Quelques exemplaires, parfois un seul au monde. Le tirage confidentiel, la pièce unique, le prototype survivant — ce que l'argent ne suffit pas toujours à obtenir.",
  },
  {
    n: "02",
    t: "L'histoire",
    d: "Une voiture sans récit n'entre pas ici. Un destin tragique, un mystère irrésolu, une star au volant, une victoire légendaire : c'est le récit qui transforme le métal en mythe.",
  },
  {
    n: "03",
    t: "L'élégance",
    d: "Le dessin avant la fonction. La ligne d'un carrossier, la sculpture d'une aile, la lumière sur une carrosserie — l'automobile comme œuvre d'art à part entière.",
  },
];

export default function ManifestePage() {
  return (
    <div className="bg-ink text-cream">
      {/* En-tête */}
      <header className="mx-auto max-w-[1400px] px-6 pb-16 pt-36 md:px-10 md:pt-48">
        <Reveal className="mb-6 flex items-center gap-4" y={16}>
          <span className="h-px w-12 bg-ocre" />
          <span className="label text-ocre">{dict.manifeste.eyebrow}</span>
        </Reveal>
        <h1 className="max-w-4xl font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.98] tracking-tight text-balance">
          <SplitText text={dict.manifeste.title} />
        </h1>
      </header>

      {/* Philosophie sur fond papier */}
      <section className="paper bg-cream text-ink">
        <div className="mx-auto max-w-[1000px] px-6 py-24 md:px-10 md:py-32">
          <Reveal y={24}>
            <p className="font-serif text-xl leading-relaxed text-sepia md:text-2xl">
              {dict.manifeste.body}
            </p>
          </Reveal>
          <Reveal y={20} delay={0.1}>
            <p className="mt-8 font-serif text-lg leading-relaxed text-sepia">
              Le Conservatoire ne vend rien. Il n'expose pas davantage de simples
              automobiles : il garde des destins. Chaque salle de ce musée numérique a été
              pensée comme un cabinet privé fermé au public — lumière chaude sur le métal,
              silence feutré, et le frisson d'approcher un trésor que le monde a presque
              oublié.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Critères */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32">
        <Reveal className="mb-16" y={20}>
          <span className="label text-ocre">Les critères de conservation</span>
          <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,3.4rem)] tracking-tight">
            Trois conditions pour entrer dans la collection.
          </h2>
        </Reveal>

        <div className="grid gap-px overflow-hidden border border-[var(--line)] bg-[var(--line)] md:grid-cols-3">
          {CRITERES.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.08} className="flex flex-col gap-4 bg-ink p-8 md:p-10">
              <span className="numeral text-5xl text-brass/40">{c.n}</span>
              <h3 className="font-display text-2xl">{c.t}</h3>
              <p className="font-serif leading-relaxed text-cream-soft/80">{c.d}</p>
            </Reveal>
          ))}
        </div>

        <Filet className="my-20" />

        <div className="grid items-center gap-10 md:grid-cols-2">
          <Reveal y={24}>
            <p className="font-accent text-3xl italic leading-snug text-cream md:text-4xl">
              « Quatre mots d'ordre nous guident : rareté, élégance, émotion, récit. »
            </p>
          </Reveal>
          <Reveal y={20} delay={0.1} className="flex flex-col items-start gap-6">
            <p className="font-serif leading-relaxed text-cream-soft/80">
              Conservateurs amoureux d'histoire autant que de mécanique, nous écrivons
              chaque fiche comme un article de revue : vérifiée dans les faits, libre dans
              le souffle. Bienvenue dans le musée.
            </p>
            <MagneticButton href="/collection" variant="solid" dataCursor={dict.nav.explore}>
              {dict.hero.cta} →
            </MagneticButton>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
