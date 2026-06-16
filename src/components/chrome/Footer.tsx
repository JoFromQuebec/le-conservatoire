import Link from "next/link";
import { dict } from "@/lib/i18n";
import { BackToTop } from "./BackToTop";

const COLS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Le Musée",
    links: [
      { href: "/collection", label: dict.nav.collection },
      { href: "/chronologie", label: dict.nav.chronologie },
      { href: "/records", label: dict.nav.records },
      { href: "/comparateur", label: dict.nav.comparateur },
      { href: "/manifeste", label: dict.nav.manifeste },
      { href: "/mon-garage", label: dict.nav.garage },
    ],
  },
  {
    title: "Salles",
    links: [
      { href: "/collection?era=1930s", label: "Pré-guerre · Art déco" },
      { href: "/collection?era=1950s", label: "Après-guerre · âge d'or" },
      { href: "/collection?era=1960s", label: "Légendes modernes" },
      { href: "/collection?story=mystère", label: "Mystères & disparues" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-ink text-cream">
      <div className="vignette pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28">
        {/* Citation */}
        <p className="max-w-3xl font-accent text-2xl italic leading-snug text-cream-soft md:text-4xl">
          {dict.footer.quote}
        </p>

        <hr className="hairline my-14" />

        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-brass/60 font-display italic text-ocre">
                C
              </span>
              <span className="font-display text-2xl">Le Conservatoire</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#b9a886]">
              {dict.manifeste.body.slice(0, 180)}…
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {dict.manifeste.values.map((v) => (
                <span
                  key={v}
                  className="rounded-full border border-brass/30 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-brass-bright"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <p className="label mb-5 text-ocre">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="link-underline text-sm text-cream-soft hover:text-ocre"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="hairline my-12" />

        <p className="mx-auto mb-10 max-w-2xl text-center font-accent text-lg italic leading-snug text-cream-soft/75 md:text-xl">
          {dict.footer.dedication}
        </p>

        <div className="flex flex-col items-start justify-between gap-4 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--fg-muted)] md:flex-row md:items-center">
          <p>© 1930–1970 · {dict.footer.credits}</p>
          <p className="max-w-md normal-case tracking-normal text-[var(--fg-faint)]">
            {dict.footer.rights}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
