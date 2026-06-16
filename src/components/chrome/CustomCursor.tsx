"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Curseur personnalisé : un point net + un halo laiton qui le suit avec inertie.
 * Change d'état au survol des éléments interactifs (lien, bouton, [data-cursor]).
 * Activé uniquement sur pointeur fin, désactivé si reduce-motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const haloX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.4 });
  const haloY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-custom");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const interactive = (e.target as HTMLElement)?.closest?.(
        'a, button, [data-cursor], input, [role="button"]',
      ) as HTMLElement | null;
      setHovering(!!interactive);
      setLabel(interactive?.getAttribute("data-cursor") ?? null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("cursor-custom");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9997]">
      {/* Halo */}
      <motion.div
        style={{ left: haloX, top: haloY }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        animate={{
          width: hovering ? 64 : 34,
          height: hovering ? 64 : 34,
          opacity: hovering ? 1 : 0.7,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 24 }}
      >
        <div className="h-full w-full rounded-full border border-brass/70 mix-blend-difference" />
      </motion.div>

      {/* Point central */}
      <motion.div
        style={{ left: x, top: y }}
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocre"
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* Libellé contextuel (data-cursor) */}
      <AnimatePresence>
        {label && (
          <motion.div
            style={{ left: haloX, top: haloY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute translate-x-5 translate-y-5 whitespace-nowrap rounded-full bg-ocre px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
