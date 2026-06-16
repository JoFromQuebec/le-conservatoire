"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, animate } from "framer-motion";
import { EASE_EXPO, EASE_INOUT } from "@/lib/motion";

/** Rideau d'intro : compteur 1930 → 1970, logo qui se révèle, puis levée. */
export function Loader() {
  const [visible, setVisible] = useState(true);
  const [year, setYear] = useState(1930);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sessionStorage.getItem("conservatoire-intro") === "done") {
      setVisible(false);
      return;
    }
    document.body.style.overflow = "hidden";

    const dur = reduce ? 0.2 : 1.6;
    const counter = animate(1930, 1970, {
      duration: dur,
      ease: EASE_EXPO,
      onUpdate: (v) => setYear(Math.round(v)),
    });

    const t = setTimeout(
      () => {
        setVisible(false);
        sessionStorage.setItem("conservatoire-intro", "done");
        document.body.style.overflow = "";
      },
      reduce ? 400 : 2400,
    );

    return () => {
      counter.stop();
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-ink text-cream"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 1, ease: EASE_INOUT }}
        >
          <div className="grain-overlay" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE_EXPO }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <span className="label text-ocre">Musée privé</span>
            <div className="font-display text-[clamp(2.4rem,7vw,5rem)] leading-none tracking-tight">
              Le Conservatoire
            </div>
            <div className="mt-2 flex items-center gap-4 font-mono text-sm tracking-[0.3em] text-brass-bright">
              <span className="h-px w-10 bg-brass/50" />
              <span className="tabular-nums">{year}</span>
              <span className="h-px w-10 bg-brass/50" />
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-10 h-px bg-gradient-to-r from-transparent via-brass to-transparent"
            initial={{ width: 0 }}
            animate={{ width: "min(40vw, 360px)" }}
            transition={{ duration: 2.2, ease: EASE_EXPO }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
