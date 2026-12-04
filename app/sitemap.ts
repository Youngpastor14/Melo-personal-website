import type { MetadataRoute } from "next";
import { JOURNAL_POSTS } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://themelokaji.com";
  const staticRoutes = ["", "/about", "/work", "/journal", "/services", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const journalRoutes = JOURNAL_POSTS.map((post) => ({
    url: `${base}/journal/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...journalRoutes];
}
