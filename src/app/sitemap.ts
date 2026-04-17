import type { MetadataRoute } from "next";

import { getAllContent } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const titles = getAllContent();

  const contentRoutes: MetadataRoute.Sitemap = titles.map((item) => ({
    url: `http://localhost:3000/title/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: "http://localhost:3000/",
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: "http://localhost:3000/search",
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: "http://localhost:3000/my-list",
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    },
    ...contentRoutes,
  ];
}
