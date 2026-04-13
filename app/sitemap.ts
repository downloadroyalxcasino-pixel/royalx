import { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/app";
import { GAMES } from "@/data/games";
import { GUIDES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_INFO.url;
  const now = new Date().toISOString();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/download`, lastModified: now, changeFrequency: "weekly", priority: 0.98 },
    { url: `${base}/games`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/bonuses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/royal-x-casino-for-pc`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/royal-x-casino-for-ios`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/old-versions`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/winning-tips`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-of-service`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/responsible-gambling`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const gamePages: MetadataRoute.Sitemap = GAMES.filter((g) => g.featured).map((game) => ({
    url: `${base}/games/${game.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const guidePages: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${base}/how-to/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticPages, ...gamePages, ...guidePages];
}
