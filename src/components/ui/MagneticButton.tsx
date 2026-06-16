"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "outline";
  className?: string;
  dataCursor?: string;
  ariaLabel?: string;
};

/** Bouton/lien magnétique avec micro-interaction tactile. */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  dataCursor,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-300";
  const styles = {
    solid: "bg-ocre text-ink hover:bg-brass-bright",
    outline:
      "border border-[var(--line-strong)] text-[var(--fg)] hover:border-ocre hover:text-ocre",
    ghost: "text-[var(--fg)] hover:text-ocre",
  }[variant];

  const classes = cn(base, styles, className);

  const label = (
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={classes} data-cursor={dataCursor} aria-label={ariaLabel}>
          {label}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className={classes}
          data-cursor={dataCursor}
          aria-label={ariaLabel}
        >
          {label}
        </button>
      )}
    </motion.div>
  );
}
