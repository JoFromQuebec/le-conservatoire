"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Bascule mode sombre chaud ↔ papier (transition animée via CSS sur <body>). */
export function ThemeToggle({ className }: { className?: string }) {
  const [paper, setPaper] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("conservatoire-theme");
    const isPaper = saved === "paper";
    setPaper(isPaper);
    document.documentElement.classList.toggle("theme-paper", isPaper);
  }, []);

  const toggle = () => {
    const next = !paper;
    setPaper(next);
    document.documentElement.classList.toggle("theme-paper", next);
    localStorage.setItem("conservatoire-theme", next ? "paper" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor={paper ? "Mode nuit" : "Mode papier"}
      aria-label={paper ? "Activer le mode sombre" : "Activer le mode papier"}
      className={cn(
        "group relative grid h-9 w-9 place-items-center rounded-full border border-[var(--line-strong)] text-[var(--fg)] transition-colors hover:border-ocre",
        className,
      )}
    >
      <span className="text-sm leading-none transition-transform duration-500 group-hover:rotate-180">
        {paper ? "☾" : "☀"}
      </span>
    </button>
  );
}
