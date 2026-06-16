import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // Imports modulaires pour alléger le JS client (framer-motion partout).
    optimizePackageImports: ["framer-motion"],
  },
  images: {
    // Dev : on sert les WebP déjà optimisés tels quels (rapide). Production : optimiseur
    // next/image actif (srcset responsive) pour le meilleur Lighthouse.
    unoptimized: process.env.NODE_ENV !== "production",
    formats: ["image/avif", "image/webp"],
    // Pour brancher de vraies photos d'archives (Unsplash, etc.), ajoute leur hôte ici.
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
    ],
  },
};

export default nextConfig;
