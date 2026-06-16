import type { Variants, Transition } from "framer-motion";

/* ============================================================
   Easings signature du Conservatoire
   ============================================================ */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const; // révélations
export const EASE_INOUT = [0.83, 0, 0.17, 1] as const; // transitions de section

export const DUR = {
  fast: 0.45,
  base: 0.7,
  slow: 1.0,
  cinematic: 1.2,
} as const;

/* Transition par défaut, cinématique. */
export const tExpo = (duration = DUR.base, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE_EXPO,
});

/* ============================================================
   Variants réutilisables
   ============================================================ */

/* Révélation simple : fondu + translation verticale */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR.base, ease: EASE_EXPO },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR.slow, ease: EASE_EXPO } },
};

/* Révélation par masque (clip-path) — effet « rideau » éditorial */
export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
  show: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: DUR.cinematic, ease: EASE_EXPO },
  },
};

/* Conteneur qui orchestre ses enfants en cascade */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren, delayChildren },
  },
});

/* Mot/lettre pour les split-text reveals */
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.6em", rotateX: -40 },
  show: {
    opacity: 1,
    y: "0em",
    rotateX: 0,
    transition: { duration: DUR.slow, ease: EASE_EXPO },
  },
};

/* Apparition latérale (filets, légendes) */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: DUR.base, ease: EASE_EXPO } },
};

/* Réglages communs pour whileInView */
export const inViewOnce = { once: true, amount: 0.3, margin: "0px 0px -10% 0px" } as const;
