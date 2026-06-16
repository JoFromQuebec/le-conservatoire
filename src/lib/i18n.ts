/* ============================================================
   i18n — clé/valeur, aucun texte en dur dans les composants.
   Locale principale : fr-CA. Structure prête pour l'anglais.
   ============================================================ */

export type Locale = "fr" | "en";
export const DEFAULT_LOCALE: Locale = "fr";

const fr = {
  brand: "Le Conservatoire",
  brandTagline: "Musée des automobiles légendaires",

  nav: {
    home: "Accueil",
    collection: "La Collection",
    chronologie: "Chronologie",
    records: "Records",
    comparateur: "Comparateur",
    manifeste: "Le Manifeste",
    garage: "Mon Garage",
    menu: "Menu",
    close: "Fermer",
    explore: "Explorer",
    discover: "Découvrir",
  },

  hero: {
    eyebrow: "Musée privé · ouvert la nuit",
    title: "Les légendes que le monde a presque oubliées.",
    lede: "1930 — 1970. Quarante ans de métal sublime, de destins brisés, de mythes qui refusent de mourir. La lumière vient de s'allumer.",
    cta: "Entrer dans la collection",
    scroll: "Fais défiler",
  },

  manifeste: {
    eyebrow: "Le pourquoi",
    title: "Je ne célèbre pas le métal. Je célèbre les destins.",
    body:
      "Ici, rien n'est à vendre. C'est une chambre forte du souvenir : la Bugatti évaporée dans la guerre, la Porsche qu'on dit maudite, la première Cobra repeinte chaque semaine pour tromper les journalistes. Chaque voiture, je la traite comme une œuvre et comme un personnage : sa provenance, son ingénierie, sa rareté. Et surtout son histoire.",
    values: ["Rareté", "Élégance", "Émotion", "Récit"],
  },

  legends: {
    eyebrow: "Les Légendes",
    title: "Six voitures, six frissons.",
    subtitle: "Celles dont l'histoire dépasse le métal.",
  },

  records: {
    eyebrow: "Les chiffres du mythe",
    title: "Quand la rareté donne le vertige.",
    mostExpensive: "Voiture la plus chère du monde",
    rarest: "Modèle le plus exclusif",
    disappeared: "Légendes disparues à jamais",
    span: "Décennies de chefs-d'œuvre",
    seeAll: "Voir tous les records",
  },

  timeline: {
    eyebrow: "Quarante ans d'or",
    title: "1930 — 1970",
    subtitle: "Le siècle où l'automobile est devenue un art.",
    cta: "Parcourir la chronologie",
  },

  gallery: {
    eyebrow: "La pellicule",
    title: "Fais défiler la collection.",
    cta: "Voir toute la collection",
  },

  collection: {
    title: "La Collection",
    lede: "Trente-six trésors réunis dans un seul cabinet : les plus rares, les plus légendaires.",
    search: "Rechercher une voiture, un constructeur, une célébrité…",
    searchHint: "Essayez « James Dean », « McQueen », « Bugatti »…",
    results: (n: number) => `${n} voiture${n > 1 ? "s" : ""}`,
    noResults: "Aucune voiture ne correspond — comme La Voiture Noire, elle reste introuvable.",
    filters: "Filtres",
    clear: "Tout effacer",
    sort: "Trier",
    viewGrid: "Grille",
    viewList: "Catalogue",
  },

  car: {
    identity: "Cartouche d'identité",
    story: "Le Récit",
    specs: "Spécifications",
    gallery: "Galerie",
    viewer: "Voir en 360°",
    rarity: "Rareté & valeur",
    facts: "Faits marquants",
    related: "À découvrir aussi",
    built: "Exemplaires",
    status: "Statut",
    country: "Pays",
    maker: "Constructeur",
    designer: "Designer / Carrossier",
    record: "Record d'enchères",
  },

  status: {
    existe: "Existe encore",
    disparue: "Disparue",
    détruite: "Détruite",
  },

  storyType: {
    célébrité: "Célébrité",
    cinéma: "Cinéma",
    mystère: "Mystère",
    tragédie: "Tragédie",
    course: "Course",
    pionnière: "Pionnière",
    design: "Design",
  },

  footer: {
    quote:
      "« La plus belle voiture jamais construite. » — Enzo Ferrari, à propos de la Jaguar E-Type.",
    dedication:
      "C'est pour toi, papa. Je voulais te faire découvrir des chars que tu ne connais pas encore — et te faire redécouvrir les histoires de ceux que tu aimes déjà. — Jonathan",
    credits: "Musée numérique éditorial — bâti par passion, pour mon père.",
    rights: "Chaque image est une archive recréée avec soin : un hommage, pas un catalogue.",
    backTop: "Haut de page",
  },

  common: {
    of: "de",
    loading: "Ouverture du Conservatoire",
  },
} as const;

export type Dictionary = typeof fr;

/**
 * Pour ajouter l'anglais : créer `const en: Dictionary = { ... }` avec les
 * mêmes clés que `fr`, l'enregistrer ci-dessous, et `getDictionary` le servira.
 */
const dictionaries: Partial<Record<Locale, Dictionary>> = { fr };

/** Renvoie le dictionnaire d'une locale (repli sur le français). */
export function getDictionary(locale: Locale = DEFAULT_LOCALE): Dictionary {
  return dictionaries[locale] ?? fr;
}

/** Dictionnaire par défaut, pour usage direct dans les composants. */
export const dict = fr;
