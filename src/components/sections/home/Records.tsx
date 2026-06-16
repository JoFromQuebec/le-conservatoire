"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteStats } from "@/lib/site";
import { dict } from "@/lib/i18n";

type Stat = {
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  kicker: string;
  sub: string;
};

/** Une ligne du « registre du mythe » : chiffre géant qui monte à l'entrée + parallax léger. */
function RecordRow({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      ref={ref}
      className="grid items-center gap-6 border-t border-brass/15 py-12 md:grid-cols-[1fr_auto] md:gap-12 md:py-16"
    >
      {/* Texte */}
      <Reveal y={24} className="order-2 flex flex-col gap-3 md:order-1">
        <div className="flex items-center gap-4">
          <span className="numeral text-2xl text-brass/40">{num}</span>
          <span className="label text-ocre">{stat.label}</span>
        </div>
        <p className="font-accent text-xl italic leading-snug text-cream-soft/75 md:text-2xl">
          {stat.kicker}
        </p>
        <span className="font-mono text-xs uppercase tracking-widest text-brass-bright">
          {stat.sub}
        </span>
      </Reveal>

      {/* Chiffre géant */}
      <motion.div
        style={reduce ? undefined : { y }}
        className="order-1 md:order-2 md:text-right"
      >
        <span className="font-display text-[clamp(3.4rem,11vw,7.5rem)] leading-[0.9] tracking-tight text-ocre">
          <Counter
            to={stat.value}
            suffix={stat.suffix}
            decimals={stat.decimals ?? 0}
            duration={2.2}
          />
        </span>
      </motion.div>
    </div>
  );
}

export function Records() {
  const s = siteStats();

  const stats: Stat[] = [
    {
      value: s.mostExpensiveValue,
      suffix: " M$",
      decimals: s.mostExpensiveValue % 1 ? 1 : 0,
      label: dict.records.mostExpensive,
      kicker: "Aux enchères, le mythe a un prix. Et il donne le vertige.",
      sub: s.mostExpensiveName,
    },
    {
      value: 1,
      suffix: "",
      label: "exemplaire · rien de plus rare au monde",
      kicker: "Bâtie une seule fois. Jamais refaite.",
      sub: "La Voiture Noire",
    },
    {
      value: s.disappeared,
      suffix: "",
      label: dict.records.disappeared,
      kicker: "Évanouies dans l'histoire. On les cherche encore.",
      sub: "Dean · Bugatti",
    },
    {
      value: 40,
      suffix: " ans",
      label: dict.records.span,
      kicker: "Quarante ans, pas une ride.",
      sub: "1930 — 1970",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <div className="guilloche pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-36">
        <SectionHeading
          eyebrow={dict.records.eyebrow}
          number="—"
          title={dict.records.title}
          className="mb-12 max-w-3xl md:mb-16"
        />

        <div>
          {stats.map((st, i) => (
            <RecordRow key={st.label} stat={st} index={i} />
          ))}
        </div>

        <div className="mt-14">
          <MagneticButton href="/records" variant="outline" dataCursor={dict.nav.discover}>
            {dict.records.seeAll}
            <span aria-hidden>→</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
