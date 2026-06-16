"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_EXPO, EASE_INOUT } from "@/lib/motion";
import { dict } from "@/lib/i18n";

const LINKS = [
  { href: "/", label: dict.nav.home, n: "01" },
  { href: "/collection", label: dict.nav.collection, n: "02" },
  { href: "/chronologie", label: dict.nav.chronologie, n: "03" },
  { href: "/records", label: dict.nav.records, n: "04" },
  { href: "/comparateur", label: dict.nav.comparateur, n: "05" },
  { href: "/manifeste", label: dict.nav.manifeste, n: "06" },
  { href: "/mon-garage", label: dict.nav.garage, n: "07" },
];

export function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9990] flex flex-col bg-cream text-ink"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE_INOUT }}
        >
          <div className="paper absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex items-center justify-between px-6 py-6 md:px-12">
            <span className="font-display text-xl italic">Le Conservatoire</span>
            <button
              type="button"
              onClick={onClose}
              data-cursor={dict.nav.close}
              aria-label={dict.nav.close}
              className="label flex items-center gap-2 text-ink hover:text-oxblood"
            >
              {dict.nav.close}
              <span className="text-lg leading-none">✕</span>
            </button>
          </div>

          <nav className="relative flex flex-1 flex-col justify-center gap-1 px-6 md:px-16">
            {LINKS.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.18 + i * 0.07, duration: 0.7, ease: EASE_EXPO }}
              >
                <Link
                  href={l.href}
                  onClick={onClose}
                  className="group flex items-baseline gap-5 border-b border-sepia/20 py-3 md:py-4"
                >
                  <span className="font-mono text-xs text-sepia">{l.n}</span>
                  <span className="font-display text-[clamp(2.4rem,9vw,6rem)] leading-[0.95] tracking-tight transition-colors group-hover:text-oxblood group-hover:italic">
                    {l.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="relative flex flex-wrap items-center justify-between gap-3 px-6 py-6 text-sepia md:px-16">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em]">
              1930 — 1970
            </p>
            <p className="max-w-sm text-sm">{dict.footer.credits}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
