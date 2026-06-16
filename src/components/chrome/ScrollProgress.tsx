"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Barre de progression de lecture (filet laiton) en haut de page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[9999] h-[2px] w-full origin-left"
    >
      <div className="h-full w-full bg-gradient-to-r from-brass via-ocre to-brass-bright" />
    </motion.div>
  );
}
