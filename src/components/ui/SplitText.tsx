"use client";

import { motion } from "framer-motion";
import { stagger, wordReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Révélation mot par mot (split-text). Le parent fournit l'élément titre
 * et les classes de typo ; ce composant gère la cascade.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger: staggerAmount = 0.07,
  once = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("inline-block [perspective:800px]", className)}
      variants={stagger(staggerAmount, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.5 }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          variants={wordReveal}
          className="mr-[0.25em] inline-block [transform-style:preserve-3d] last:mr-0"
          aria-hidden="true"
        >
          {w}
        </motion.span>
      ))}
    </motion.span>
  );
}
