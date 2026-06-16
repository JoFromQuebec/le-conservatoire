"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { dict } from "@/lib/i18n";

const START = 1930;
const END = 1970;
const pct = (y: number) => ((y - START) / (END - START)) * 100;

const DECADES = [1930, 1940, 1950, 1960, 1970];
const EVENTS = [
  { year: 1935, label: "Duesenberg SSJ, luxe d'Hollywood", side: "top" },
  { year: 1948, label: "Tucker 48 : le rêve brisé", side: "bottom" },
  { year: 1955, label: "Mort de James Dean au volant", side: "top" },
  { year: 1962, label: "La première Cobra de Shelby", side: "bottom" },
  { year: 1968, label: "Bullitt, course-poursuite mythique", side: "top" },
  { year: 1970, label: "Première victoire Porsche au Mans", side: "bottom" },
] as const;

/** Un événement qui s'allume quand la ligne dorée atteint sa position (scroll-scrubbé). */
function EventMarker({
  event,
  progress,
  reduce,
}: {
  event: (typeof EVENTS)[number];
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const t = pct(event.year) / 100; // seuil d'allumage le long du scroll
  const ignite = useTransform(progress, [Math.max(0, t - 0.07), t], [0, 1]);
  const dotScale = useTransform(ignite, [0, 1], [0.3, 1]);
  const ringScale = useTransform(ignite, [0, 1], [0.6, 1]);
  const ringOpacity = useTransform(ignite, [0, 1], [0, 0.18]);
  const labelY = useTransform(ignite, [0, 1], [event.side === "top" ? 8 : -8, 0]);

  const on = reduce ? {} : { opacity: ignite };

  return (
    <div
      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pct(event.year)}%` }}
    >
      {/* Halo */}
      <motion.span
        aria-hidden
        style={reduce ? { opacity: 0.18 } : { scale: ringScale, opacity: ringOpacity }}
        className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocre"
      />
      {/* Point */}
      <motion.span
        style={reduce ? {} : { scale: dotScale }}
        className="block h-2.5 w-2.5 rounded-full bg-ocre ring-4 ring-ocre/15"
      />
      {/* Libellé */}
      <motion.div
        style={reduce ? {} : { ...on, y: labelY }}
        className="absolute left-1/2 w-36 -translate-x-1/2 text-center"
        {...(event.side === "top"
          ? { "data-side": "top" }
          : { "data-side": "bottom" })}
      >
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={
            event.side === "top"
              ? { bottom: "calc(100% + 14px)" }
              : { top: "calc(100% + 14px)" }
          }
        >
          <span className="block font-mono text-xs text-ocre">{event.year}</span>
          <span className="mt-1 block w-36 text-xs leading-snug text-cream-soft/80">
            {event.label}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export function TimelinePreview() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const headLeft = useTransform(lineScale, (v) => `${v * 100}%`);

  return (
    <section className="relative overflow-hidden bg-ink-800 text-cream">
      <div className="relative mx-auto max-w-[1500px] px-6 py-28 md:px-10 md:py-36">
        <SectionHeading
          eyebrow={dict.timeline.eyebrow}
          number="—"
          title={dict.timeline.title}
          subtitle={dict.timeline.subtitle}
          className="mb-24 max-w-3xl"
        />

        <div ref={ref} className="relative mx-auto h-[320px] w-full">
          {/* Ligne de base */}
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-brass/15" />
          {/* Ligne dorée qui se trace au scroll */}
          <motion.div
            style={{ scaleX: reduce ? 1 : lineScale }}
            className="absolute left-0 right-0 top-1/2 h-px origin-left -translate-y-1/2 bg-gradient-to-r from-ocre via-brass to-brass-bright"
          />
          {/* Tête lumineuse au bout de la ligne */}
          {!reduce && (
            <motion.span
              aria-hidden
              style={{ left: headLeft }}
              className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-bright shadow-[0_0_16px_4px_rgba(200,150,42,0.5)]"
            />
          )}

          {/* Décennies */}
          {DECADES.map((d) => (
            <div
              key={d}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pct(d)}%` }}
            >
              <span className="block h-3 w-px bg-brass/40" />
              <span className="numeral mt-3 block text-2xl text-brass/50">{d}</span>
            </div>
          ))}

          {/* Événements qui s'allument au passage de la ligne */}
          {EVENTS.map((e) => (
            <EventMarker key={e.year} event={e} progress={lineScale} reduce={reduce} />
          ))}
        </div>

        <div className="mt-16">
          <MagneticButton href="/chronologie" variant="outline" dataCursor={dict.nav.explore}>
            {dict.timeline.cta}
            <span aria-hidden>→</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
