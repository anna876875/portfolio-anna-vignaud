import type { MetadataRoute } from "next";
import { PROJECT_TILES } from "@/lib/projects-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://annavignaud.fr";
  const now = new Date();

  const projects: MetadataRoute.Sitemap = PROJECT_TILES.map((t) => ({
    url: `${base}/projets/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    { url: base,                            lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${base}/about`,                 lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/boite-a-outils`,        lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...projects,
  ];
}
