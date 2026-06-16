import type { Metadata } from "next";

/**
 * Métadonnées d'une page interne : titre, description, canonique auto-référente
 * et Open Graph aligné sur le titre (sinon les pages héritent de l'OG racine).
 * Le chemin est résolu en URL absolue par Next via `metadataBase`.
 */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
  };
}
