import type { MetadataRoute } from "next";
import { cases, siteUrl } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...cases.map((c) => ({ url: `${siteUrl}/work/${c.slug}/`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
