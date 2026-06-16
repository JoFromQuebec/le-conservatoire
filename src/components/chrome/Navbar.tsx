"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { dict } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { RandomCarButton } from "./RandomCarButton";
import { MenuOverlay } from "./MenuOverlay";

const NAV = [
  { href: "/collection", label: dict.nav.collection },
  { href: "/chronologie", label: dict.nav.chronologie },
  { href: "/records", label: dict.nav.records },
  { href: "/manifeste", label: dict.nav.manifeste },
  { href: "/mon-garage", label: dict.nav.garage },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 48);
  });

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={cn(
          "fixed inset-x-0 top-0 z-[9980] transition-all duration-500",
          scrolled
            ? "bg-[var(--bg)]/80 py-3 backdrop-blur-md"
            : "bg-transparent py-5",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-10",
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[var(--fg)]"
            aria-label={dict.brand}
          >
            <span className="grid h-8 w-8 place-items-center rounded-full border border-brass/60 font-display text-sm italic text-ocre transition-colors group-hover:bg-ocre group-hover:text-ink">
              C
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-lg tracking-tight">
                Le Conservatoire
              </span>
              <span className="label text-[0.55rem] tracking-[0.3em] text-[var(--fg-muted)]">
                {dict.brandTagline}
              </span>
            </span>
          </Link>

          {/* Liens (desktop) */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="label link-underline text-[var(--fg)] transition-colors hover:text-ocre"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <RandomCarButton className="hidden sm:grid" />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              data-cursor={dict.nav.menu}
              aria-label={dict.nav.menu}
              className="flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-2 text-[var(--fg)] transition-colors hover:border-ocre hover:text-ocre"
            >
              <span className="label hidden text-[var(--fg)] sm:inline">
                {dict.nav.menu}
              </span>
              <span className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
