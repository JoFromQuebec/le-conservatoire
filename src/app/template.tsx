"use client";

import { motion } from "framer-motion";
import { EASE_EXPO } from "@/lib/motion";

/** Transition d'entrée appliquée à chaque navigation (re-monté par route). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
