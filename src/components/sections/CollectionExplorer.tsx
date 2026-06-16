"use client";

import { useMemo, useState } from "react";
import { CarCard } from "@/components/sections/CarCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Car, Era, StoryType } from "@/data/types";
import { STORY_META, ERA_META } from "@/lib/taxonomy";
import { dict } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ERA_ORDER: Era[] = ["1930s", "1940s", "1950s", "1960s", "1970s"];
const ERAS: Era[] = ["1930s", "1940s", "1950s", "1960s"];
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const STORY_TYPES: StoryType[] = [
  "célébrité",
  "cinéma",
  "mystère",
  "tragédie",
  "course",
  "pionnière",
  "design",
];
type Sort = "rarity" | "value" | "year" | "alpha";
const SORTS: { key: Sort; label: string }[] = [
  { key: "rarity", label: "Rareté" },
  { key: "value", label: "Valeur" },
  { key: "year", label: "Année" },
  { key: "alpha", label: "A → Z" },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor=" "
      className={cn(
        "rounded-full border px-4 py-1.5 font-condensed text-[0.72rem] uppercase tracking-[0.18em] transition-colors",
        active
          ? "border-ocre bg-ocre text-ink"
          : "border-[var(--line-strong)] text-[var(--fg-muted)] hover:border-ocre hover:text-ocre",
      )}
    >
      {children}
    </button>
  );
}

export function CollectionExplorer({ cars }: { cars: Car[] }) {
  const [q, setQ] = useState("");
  const [era, setEra] = useState<Era | null>(null);
  const [story, setStory] = useState<StoryType | null>(null);
  const [sort, setSort] = useState<Sort>("rarity");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = cars.filter((c) => {
      if (era && c.era !== era) return false;
      if (story && c.storyType !== story) return false;
      if (needle) {
        const hay = [
          c.name,
          c.maker,
          c.country,
          ...(c.people || []),
          ...(c.tags || []),
          c.storyType,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "value") return (b.valueUSDM ?? 0) - (a.valueUSDM ?? 0);
      if (sort === "year") return a.yearStart - b.yearStart;
      if (sort === "alpha") return a.name.localeCompare(b.name, "fr");
      return b.rarity - a.rarity;
    });
  }, [cars, q, era, story, sort]);

  // Regroupement en « salles » par décennie (ordre chronologique), tri appliqué dans chaque salle.
  const rooms = useMemo(() => {
    const map = new Map<Era, Car[]>();
    for (const c of filtered) {
      const arr = map.get(c.era) ?? [];
      arr.push(c);
      map.set(c.era, arr);
    }
    return ERA_ORDER.filter((e) => map.has(e)).map((e) => ({ era: e, list: map.get(e)! }));
  }, [filtered]);

  const hasFilters = Boolean(q || era || story);

  return (
    <div>
      {/* Barre d'outils — collante sous la navbar */}
      <div className="mb-12 border-b border-[var(--line)] bg-[var(--bg)]/90 py-4 backdrop-blur-md md:sticky md:top-[64px] md:z-30 md:-mx-10 md:px-10">
        {/* Recherche */}
        <div className="relative mb-4">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={dict.collection.search}
            aria-label={dict.collection.search}
            className="w-full border-b border-[var(--line-strong)] bg-transparent py-2.5 pr-10 font-serif text-lg text-[var(--fg)] outline-none placeholder:text-[var(--fg-faint)] focus:border-ocre md:text-xl"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--fg-faint)]"
          >
            ⌕
          </span>
        </div>

        {/* Filtres + tri + compte */}
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="label mr-1 text-[var(--fg-faint)]">Époque</span>
            {ERAS.map((e) => (
              <Chip key={e} active={era === e} onClick={() => setEra(era === e ? null : e)}>
                {ERA_META[e].range}
              </Chip>
            ))}
          </div>
          <span className="hidden h-4 w-px bg-[var(--line-strong)] lg:block" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="label mr-1 text-[var(--fg-faint)]">Histoire</span>
            {STORY_TYPES.map((s) => (
              <Chip
                key={s}
                active={story === s}
                onClick={() => setStory(story === s ? null : s)}
              >
                <span aria-hidden>{STORY_META[s].icon}</span> {STORY_META[s].label}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:ml-auto">
            <div className="flex flex-wrap items-center gap-2">
              <span className="label mr-1 text-[var(--fg-faint)]">{dict.collection.sort}</span>
              {SORTS.map((s) => (
                <Chip key={s.key} active={sort === s.key} onClick={() => setSort(s.key)}>
                  {s.label}
                </Chip>
              ))}
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
              {dict.collection.results(filtered.length)}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setEra(null);
                  setStory(null);
                }}
                className="label link-underline text-ocre"
              >
                {dict.collection.clear}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Résultats — en salles de musée */}
      {filtered.length === 0 ? (
        <p className="py-24 text-center font-accent text-2xl italic text-[var(--fg-muted)]">
          {dict.collection.noResults}
        </p>
      ) : (
        rooms.map((room, ri) => (
          <section key={room.era} className="mb-16">
            {/* Cartel de salle */}
            <Reveal
              y={20}
              className="mb-8 mt-4 flex items-end gap-5 border-b border-brass/15 pb-5"
            >
              <span className="numeral text-[clamp(2.4rem,6vw,4.2rem)] leading-none text-brass/25">
                {ROMAN[ri]}
              </span>
              <div className="flex-1">
                <span className="label text-ocre">
                  Salle {ROMAN[ri]} · {ERA_META[room.era].range}
                </span>
                <h2 className="mt-1 font-display text-[clamp(1.5rem,3.5vw,2.6rem)] leading-none tracking-tight">
                  {ERA_META[room.era].label}
                </h2>
              </div>
              <span className="shrink-0 font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
                {room.list.length} voiture{room.list.length > 1 ? "s" : ""}
              </span>
            </Reveal>

            {/* Grille de la salle */}
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {room.list.map((car, i) => (
                <Reveal key={car.slug} y={28} delay={Math.min(i * 0.04, 0.32)}>
                  <CarCard car={car} />
                </Reveal>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
