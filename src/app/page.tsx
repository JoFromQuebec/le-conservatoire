import { Loader } from "@/components/sections/home/Loader";
import { Hero } from "@/components/sections/home/Hero";
import { Manifeste } from "@/components/sections/home/Manifeste";
import { Legendes } from "@/components/sections/home/Legendes";
import { Records } from "@/components/sections/home/Records";
import { TimelinePreview } from "@/components/sections/home/TimelinePreview";
import { FilmGallery } from "@/components/sections/home/FilmGallery";
import { SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Museum",
  name: "Le Conservatoire",
  description:
    "Musée numérique éditorial des automobiles les plus rares et légendaires construites entre 1930 et 1970.",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  inLanguage: "fr-CA",
  knowsAbout: [
    "Automobiles de collection",
    "Histoire de l'automobile",
    "Design automobile",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Loader />
      <Hero />
      <Manifeste />
      <Legendes />
      <Records />
      <TimelinePreview />
      <FilmGallery />
    </>
  );
}
