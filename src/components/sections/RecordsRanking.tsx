"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CarImage } from "@/components/ui/CarImage";
import { Flag } from "@/components/ui/Flag";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import type { Car } from "@/data/types";
import { accentColor } from "@/lib/taxonomy";
import { fmtMillions } from "@/lib/utils";
import { EASE_EXPO } from "@/lib/motion";

export function RecordsRanking({ cars }: { cars: Car[] }) {
  const ranked = cars
    .filter((c) => (c.valueUSDM ?? 0) > 0)
    .sort((a, b) => (b.valueUSDM ?? 0) - (a.valueUSDM ?? 0))
    .slice(0, 14);
  const max = ranked[0]?.valueUSDM ?? 1;
  const top = ranked[0];
  const rest = ranked.slice(1);

  return (
    <div>
      {/* Record absolu — le podium */}
      {top && (
        <Reveal y={28} className="mb-14">
          <Link
            href={`/collection/${top.slug}`}
            data-cursor="Découvrir"
            className="group grid items-stretch gap-6 md:grid-cols-[1.1fr_1fr] md:gap-10"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-brass/20 shadow-[var(--shadow-plate)]">
              <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                <CarImage car={top} sizes="(max-width: 768px) 100vw, 50vw" priority />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-brass/40 bg-ink/50 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-widest text-brass-bright backdrop-blur-sm">
                № 1 · Record absolu
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <span className="label text-ocre">Le record absolu</span>
              <span className="mt-3 font-display text-[clamp(3rem,9vw,6rem)] leading-none text-ocre">
                <Counter
                  to={top.valueUSDM ?? 0}
                  suffix=" M$"
                  decimals={(top.valueUSDM ?? 0) % 1 ? 1 : 0}
                  duration={2.4}
                />
              </span>
              <h2 className="mt-5 font-display text-3xl leading-tight transition-colors group-hover:text-ocre md:text-4xl">
                <Flag code={top.flag} /> {top.shortName}
              </h2>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
                {top.maker} · {top.years}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-ocre">
                Découvrir l&rsquo;histoire <span aria-hidden>→</span>
              </span>
            </div>
          </Link>
        </Reveal>
      )}

      {/* Le reste du classement */}
      <ol className="flex flex-col">
        {rest.map((car, idx) => {
          const i = idx + 1; // rang réel (le podium est 0)
          return (
            <li key={car.slug} className="border-t border-[var(--line)] last:border-b">
              <Link
                href={`/collection/${car.slug}`}
                data-cursor="Découvrir"
                className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-5 md:gap-8"
              >
                <span className="numeral text-2xl text-brass/40 md:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg transition-colors group-hover:text-ocre md:text-2xl">
                    {car.shortName}
                  </p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-[var(--fg-faint)]">
                    <Flag code={car.flag} /> {car.maker} · {car.years}
                  </p>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: accentColor(car.accent) }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${((car.valueUSDM ?? 0) / max) * 100}%` }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 1.1, delay: idx * 0.04, ease: EASE_EXPO }}
                    />
                  </div>
                </div>
                <span className="whitespace-nowrap font-display text-xl text-ocre md:text-3xl">
                  {fmtMillions(car.valueUSDM ?? 0)}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
