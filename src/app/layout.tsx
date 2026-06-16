import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  Cormorant_Garamond,
  Oswald,
  JetBrains_Mono,
  Lora,
  Inter,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { GrainOverlay } from "@/components/chrome/GrainOverlay";
import { CustomCursor } from "@/components/chrome/CustomCursor";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { KonamiEgg } from "@/components/chrome/KonamiEgg";
import { SITE_URL } from "@/lib/site";

/* Titres d'affichage — Didone à fort contraste (planche de mode / concours d'élégance 1930) */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  display: "swap",
  style: ["normal", "italic"],
});
/* Accents éditoriaux / citations */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});
/* Labels de catalogue condensés (plaques d'exposition) */
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-oswald",
  display: "swap",
  preload: false,
});
/* Cartouche d'ingénieur (specs) */
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});
/* Corps éditorial (récits) */
const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});
/* UI fonctionnelle */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const fontVars = [
  bodoni.variable,
  cormorant.variable,
  oswald.variable,
  jetbrains.variable,
  lora.variable,
  inter.variable,
].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Le Conservatoire — Musée des automobiles légendaires (1930–1970)",
    template: "%s · Le Conservatoire",
  },
  description:
    "Un musée numérique éditorial consacré aux automobiles les plus rares, précieuses et légendaires jamais construites entre 1930 et 1970. Rareté. Élégance. Émotion. Récit.",
  keywords: [
    "automobiles classiques",
    "voitures rares",
    "musée automobile",
    "Bugatti",
    "Ferrari",
    "concours d'élégance",
    "collection",
  ],
  openGraph: {
    type: "website",
    locale: "fr_CA",
    siteName: "Le Conservatoire",
    title: "Le Conservatoire — Les chefs-d'œuvre roulants que le monde a presque oubliés",
    description:
      "Rareté, élégance, émotion et récit. Un musée privé des automobiles légendaires, 1930–1970.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Conservatoire",
    description: "Musée numérique des automobiles légendaires, 1930–1970.",
  },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#16130f",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA" className={`${fontVars} antialiased`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10002] focus:rounded-full focus:bg-ocre focus:px-5 focus:py-2 focus:font-condensed focus:text-sm focus:uppercase focus:tracking-widest focus:text-ink"
        >
          Aller au contenu
        </a>
        <GrainOverlay />
        <CustomCursor />
        <ScrollProgress />
        <KonamiEgg />
        <SmoothScroll>
          <Navbar />
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
