import type { Accent, StoryType, CarStatus, Era } from "@/data/types";

/** Couleur d'ambiance par accent (valeur CSS pour --car-accent). */
export const ACCENTS: Record<Accent, { color: string; soft: string; name: string }> = {
  brass: { color: "#c9a86b", soft: "#b08d57", name: "Laiton" },
  ocre: { color: "#c8962a", soft: "#a87a1f", name: "Ocre" },
  oxblood: { color: "#8a2c2d", soft: "#5c1a1b", name: "Oxblood" },
  racing: { color: "#2f5e4c", soft: "#1b3a2f", name: "British Racing Green" },
  steel: { color: "#3a5563", soft: "#22323c", name: "Bleu acier" },
  cream: { color: "#e7dabf", soft: "#c8b896", name: "Parchemin" },
};

/** Métadonnées d'un type d'histoire (pastille). */
export const STORY_META: Record<StoryType, { label: string; icon: string }> = {
  célébrité: { label: "Célébrité", icon: "★" },
  cinéma: { label: "Cinéma", icon: "🎬" },
  mystère: { label: "Mystère", icon: "🕵" },
  tragédie: { label: "Tragédie", icon: "⚑" },
  course: { label: "Course", icon: "🏁" },
  pionnière: { label: "Pionnière", icon: "✦" },
  design: { label: "Design", icon: "◆" },
};

export const STATUS_META: Record<CarStatus, { label: string; tone: string }> = {
  existe: { label: "Existe encore", tone: "#2f5e4c" },
  disparue: { label: "Disparue", tone: "#c8962a" },
  détruite: { label: "Détruite", tone: "#8a2c2d" },
};

export const ERA_META: Record<Era, { label: string; range: string }> = {
  "1930s": { label: "Pré-guerre", range: "Années 1930" },
  "1940s": { label: "Reconstruction", range: "Années 1940" },
  "1950s": { label: "Âge d'or", range: "Années 1950" },
  "1960s": { label: "Légendes modernes", range: "Années 1960" },
  "1970s": { label: "Crépuscule", range: "Années 1970" },
};

/** Renvoie la couleur d'accent d'une voiture. */
export function accentColor(accent: Accent): string {
  return ACCENTS[accent]?.color ?? ACCENTS.brass.color;
}
