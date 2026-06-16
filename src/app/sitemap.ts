import type { MetadataRoute } from "next";
import { cars } from "@/data/cars";
import { SITE_URL as BASE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/collection", "/chronologie", "/records", "/comparateur", "/manifeste"].map(
    (path) => ({
      url: `${BASE}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const fiches = cars.map((c) => ({
    url: `${BASE}/collection/${c.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...routes, ...fiches];
}
