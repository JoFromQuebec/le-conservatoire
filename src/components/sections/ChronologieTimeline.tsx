"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { Flag } from "@/components/ui/Flag";
import { PastilleHistoire } from "@/components/ui/PastilleHistoire";
import { ERA_META } from "@/lib/taxonomy";
import { EASE_EXPO } from "@/lib/motion";
import type { Era, StoryType } from "@/data/types";

export type ChronoEntry =
  | {
      kind: "car";
      year: number;
      slug: string;
      name: string;
      tagline: string;
      storyType: StoryType;
      flag: string;
      era: Era;
    }
  | { kind: "event"; year: number; label: string; era: Era };

type Group = { era: Era; items: ChronoEntry[] };

/** Pastille de timeline qui « s'allume » (grossit + apparaît) à l'entrée dans le champ. */
function ChronoDot({ car }: { car: boolean }) {
  return (
    <motion.span
      aria-hidden
      initial={{ scale: 0.3, opacity: 0.25 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.9, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.5, ease: EASE_EXPO }}
      className={`absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${
        car ? "bg-ocre shadow-[0_0_0_4px_rgba(200,150,42,0.12)]" : "bg-oxblood-bright"
      }`}
    />
  );
}

export function ChronologieTimeline({ groups }: { groups: Group[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 12%", "end 88%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative">
      {/* Épine dorsale : ligne de base + remplissage doré au scroll */}
      <div className="absolute bottom-0 left-0 top-0 w-px bg-[var(--line-strong)]" />
      <motion.div
        style={{ scaleY: reduce ? 1 : fill }}
        className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-ocre via-brass to-brass-bright"
      />

      {groups.map((g) => (
        <section key={g.era} className="mb-16">
          <Reveal y={18} className="mb-8 flex items-baseline gap-5 pl-8">
            <span className="numeral text-5xl text-brass/30 md:text-7xl">
              {g.era.replace("s", "")}
            </span>
            <span className="label text-ocre">{ERA_META[g.era].label}</span>
          </Reveal>

          <div>
            {g.items.map((e, i) => (
              <div key={`${e.year}-${i}`} className="relative mb-7 pl-8">
                <ChronoDot car={e.kind === "car"} />
                <Reveal y={16} delay={Math.min(i * 0.03, 0.25)}>
                  {e.kind === "car" ? (
                    <Link href={`/collection/${e.slug}`} className="group block">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-sm text-brass-bright">{e.year}</span>
                        <PastilleHistoire type={e.storyType} size="sm" />
                      </div>
                      <p className="mt-1 font-display text-xl transition-colors group-hover:text-ocre md:text-2xl">
                        <Flag code={e.flag} /> {e.name}
                      </p>
                      <p className="font-serif text-cream-soft/70">{e.tagline}</p>
                    </Link>
                  ) : (
                    <>
                      <span className="font-mono text-sm text-oxblood-bright">{e.year}</span>
                      <p className="mt-1 font-accent text-xl italic text-cream-soft/80">
                        {e.label}
                      </p>
                    </>
                  )}
                </Reveal>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
