"use client";

import { motion } from "framer-motion";
import { EASE_EXPO } from "@/lib/motion";

/** Révélation au scroll : fondu + translation verticale (respecte reduce-motion via CSS). */
export function Reveal({
  children,
  className,
  y = 36,
  delay = 0,
  duration = 0.75,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.25, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}
