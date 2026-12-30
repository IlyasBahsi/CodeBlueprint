import type { MetadataRoute } from "next";
import { categoryOrder } from "@/data/categories";
import { patterns } from "@/data/patterns";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/patterns", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.4, changeFrequency: "monthly" as const },
  ];

  return [
    ...staticPages.map(({ path, priority, changeFrequency }) => ({
      url: absoluteUrl(path),
      priority,
      changeFrequency,
    })),
    ...categoryOrder.map((category) => ({
      url: absoluteUrl(`/categories/${category}`),
      priority: 0.7,
      changeFrequency: "weekly" as const,
    })),
    ...patterns.map((pattern) => ({
      url: absoluteUrl(`/patterns/${pattern.slug}`),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];
}
