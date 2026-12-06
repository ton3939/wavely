import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { AREAS } from "@/lib/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now, changeFrequency: "hourly", priority: 1 },
    { url: `${SITE.url}/area`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    // エリア別ページ（AREAS に追加すると自動でここにも載る）
    ...AREAS.map((a) => ({
      url: `${SITE.url}/area/${a.slug}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    { url: `${SITE.url}/news`, lastModified: now, changeFrequency: "hourly", priority: 0.6 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
