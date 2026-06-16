"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { CarImage } from "@/components/ui/CarImage";
import { PastilleHistoire } from "@/components/ui/PastilleHistoire";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { accentColor } from "@/lib/taxonomy";
import { legends } from "@/lib/site";
import { dict } from "@/lib/i18n";
import type { Car } from "@/data/types";

/**
 * Un chapitre « légende » en scroll-storytelling : le visuel reste ÉPINGLÉ
 * (sticky) et zoome lentement pendant que le récit défile à côté, avec des
 * révélations échelonnées. Côtés alternés. Sur mobile : empilé, sans épinglage.
 */
function LegendPanel({ car, index, total }: { car: Car; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const reverse = index % 2 === 1;
  const accent = accentColor(car.accent);
  const excerpt = car.story.split("\n\n")[0];
  const num = String(index + 1).padStart(2, "0");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, 0.55]);

  return (
    <div ref={ref} className="relative border-t border-[var(--line)] md:grid md:grid-cols-2">
      {/* VISUEL — épinglé, zoom lent au scroll */}
      <div
        className={cn(
          "relative overflow-hidden md:sticky md:top-0 md:h-screen md:self-start",
          reverse && "md:order-2",
        )}
      >
        <motion.div
          style={reduce ? undefined : { scale, opacity: imageOpacity }}
          className="relative h-[60vh] w-full md:h-full"
        >
          <CarImage car={car} sizes="(max-width: 768px) 100vw, 50vw" />
        </motion.div>

        {/* dégradés : ancrage du texte + profondeur côté pli */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/25" />
        <div
          className={cn(
            "pointer-events-none absolute inset-y-0 hidden w-2/5 md:block",
            reverse
              ? "right-0 bg-gradient-to-l from-ink/75 to-transparent"
              : "left-0 bg-gradient-to-r from-ink/75 to-transparent",
          )}
        />

        <div className="absolute left-5 top-5 md:left-8 md:top-8">
          <PastilleHistoire type={car.storyType} />
        </div>
        <span
          aria-hidden
          className="numeral pointer-events-none absolute bottom-1 right-5 text-[clamp(5rem,15vw,12rem)] leading-none text-cream/10 md:bottom-4 md:right-10"
        >
          {num}
        </span>
      </div>

      {/* RÉCIT — défile pendant que le visuel reste épinglé */}
      <div
        className={cn(
          "flex flex-col justify-center gap-7 px-6 py-20 md:min-h-screen md:px-14 md:py-[40vh] lg:px-20",
          reverse && "md:order-1",
        )}
      >
        <Reveal y={20} className="flex items-center gap-3">
          <span aria-hidden className="text-lg">
            {car.flag}
          </span>
          <span className="label text-[var(--fg-muted)]">
            {car.maker} · {car.years}
          </span>
          <span aria-hidden className="h-px flex-1 bg-[var(--line-strong)]" />
          <span className="numeral text-sm text-brass/60">
            {num} / {String(total).padStart(2, "0")}
          </span>
        </Reveal>

        <Reveal y={28} delay={0.05}>
          <h3 className="font-display text-[clamp(2.1rem,4.4vw,4rem)] leading-[1.0] tracking-tight text-balance text-[var(--fg)]">
            {car.tagline}
          </h3>
        </Reveal>

        <Reveal y={24} delay={0.1}>
          <p
            className="border-l-2 pl-5 font-accent text-xl italic leading-snug text-[var(--fg-muted)] md:text-2xl"
            style={{ borderColor: accent }}
          >
            « {car.pullQuote} »
          </p>
        </Reveal>

        <Reveal y={20} delay={0.14}>
          <p className="max-w-xl font-serif leading-relaxed text-[var(--fg-muted)] line-clamp-4">
            {excerpt}
          </p>
        </Reveal>

        <Reveal y={18} delay={0.18} className="mt-2 flex flex-wrap items-center gap-5">
          <MagneticButton
            href={`/collection/${car.slug}`}
            variant="solid"
            dataCursor={dict.nav.discover}
          >
            {car.shortName} <span aria-hidden>→</span>
          </MagneticButton>
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--fg-faint)]">
            {car.rarityLabel}
          </span>
        </Reveal>
      </div>
    </div>
  );
}

export function Legendes() {
  return (
    <section className="relative bg-ink text-cream">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="py-24 md:py-32">
          <SectionHeading
            eyebrow={dict.legends.eyebrow}
            number="01"
            title={dict.legends.title}
            subtitle={dict.legends.subtitle}
            className="max-w-3xl"
          />
        </div>
      </div>
      <div className="mx-auto max-w-[1700px]">
        {legends.map((car, i) => (
          <LegendPanel key={car.slug} car={car} index={i} total={legends.length} />
        ))}
      </div>
    </section>
  );
}
