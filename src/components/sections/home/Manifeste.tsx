import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { dict } from "@/lib/i18n";

const VALUE_DESC: Record<string, string> = {
  Rareté: "Quelques exemplaires. Parfois un seul au monde.",
  Élégance: "Le dessin avant la fonction, toujours.",
  Émotion: "Le frisson avant la fiche technique.",
  Récit: "Derrière chaque carrosserie, un destin.",
};

export function Manifeste() {
  return (
    <section className="paper relative bg-cream text-ink">
      <div className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-40">
        <div className="grid gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Reveal className="flex items-center gap-4" y={20}>
              <span className="numeral text-3xl text-sepia/50">00</span>
              <span className="label text-oxblood">{dict.manifeste.eyebrow}</span>
            </Reveal>
            <h2 className="mt-8 font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.04] tracking-tight text-balance">
              <SplitText text={dict.manifeste.title} />
            </h2>
          </div>

          <div className="flex flex-col gap-10 md:pt-16">
            <Reveal y={24}>
              <p className="font-serif text-lg leading-relaxed text-sepia md:text-xl">
                {dict.manifeste.body}
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-px overflow-hidden border border-sepia/15 bg-sepia/15">
              {dict.manifeste.values.map((v, i) => (
                <Reveal
                  key={v}
                  delay={i * 0.08}
                  className="flex flex-col gap-2 bg-cream px-6 py-7"
                >
                  <span className="numeral text-2xl text-oxblood">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl">{v}</span>
                  <span className="text-sm leading-snug text-sepia">
                    {VALUE_DESC[v]}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
