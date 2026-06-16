/* ============================================================
   Modèle de données — source unique de vérité du répertoire.
   ============================================================ */

export type StoryType =
  | "célébrité"
  | "cinéma"
  | "mystère"
  | "tragédie"
  | "course"
  | "pionnière"
  | "design";

export type CarStatus = "existe" | "disparue" | "détruite";

export type Era = "1930s" | "1940s" | "1950s" | "1960s" | "1970s";

/** Accent de palette appliqué à la voiture (couleur d'ambiance). */
export type Accent = "brass" | "ocre" | "oxblood" | "racing" | "steel" | "cream";

export interface CarFact {
  year: string;
  label: string;
}

export interface Car {
  /* — Identité — */
  slug: string;
  name: string; // nom d'affichage complet
  shortName: string; // pour cartes / navigation
  maker: string;
  country: string; // nom du pays (FR)
  countryCode: string; // code ISO (drapeau)
  flag: string; // emoji drapeau
  era: Era;
  yearStart: number;
  yearEnd: number;
  years: string; // libellé « 1936–1938 »

  /* — Rareté & production — */
  built: number | null; // nombre d'exemplaires (null si inconnu)
  builtLabel: string; // « 4 construits, 3 connus »
  designer?: string;
  carrossier?: string;

  /* — Spécifications (cartouche d'ingénieur) — */
  engine: string;
  power: string;
  topSpeed: string;
  acceleration?: string; // 0–100 km/h
  weight?: string;
  transmission?: string;
  drivetrain?: string;

  /* — Valeur — */
  value: string; // « Estimée à 100 M$+ »
  valueUSDM: number | null; // millions USD (records / tri)
  rarity: number; // indice 1–100
  rarityLabel: string;
  status: CarStatus;

  /* — Récit — */
  people: string[]; // célébrités liées (recherche)
  storyType: StoryType;
  tags: string[]; // marqueurs secondaires
  featured: boolean; // ⭐ / 🏆 histoire vedette
  accent: Accent;
  tagline: string; // accroche courte
  pullQuote: string; // citation dramatique
  story: string; // récit long (paragraphes séparés par \n\n)
  facts: CarFact[]; // mini-chronologie du destin

  /* — Médias — */
  image: string; // espace réservé (// REMPLACER par photo officielle)
  gallery: string[];
  turntable?: string[]; // séquence 360° (vues réparties autour de la voiture)
  video360?: string; // vidéo d'orbite 360° fluide (mp4) — vrai 360
  images360?: string[];
  relatedSlugs?: string[];
}
