"use client";

import { dict } from "@/lib/i18n";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      data-cursor="↑"
      className="label link-underline text-[var(--fg-muted)] transition-colors hover:text-ocre"
    >
      {dict.footer.backTop} ↑
    </button>
  );
}
