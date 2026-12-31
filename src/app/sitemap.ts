import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { blogPosts } from "@/data/blog";
import { locations } from "@/data/locations";
import { stories } from "@/data/stories";

export const dynamic = "force-static";

const BASE = "https://sbabhinav.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/about/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contact/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/services/`, changeFrequency: "monthly", priority: 0.8 },
    ...services.map((s) => ({
      url: `${BASE}/services/${s.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/portfolio/`, changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${BASE}/portfolio/${p.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/stories/`, changeFrequency: "monthly", priority: 0.8 },
    ...stories.map((s) => ({
      url: `${BASE}/stories/${s.slug}/`,
      lastModified: s.date,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...locations.map((l) => ({
      url: `${BASE}/${l.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${BASE}/pre-wedding-shoot-price-himachal/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${BASE}/blog/`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/privacy-policy/`, changeFrequency: "yearly", priority: 0.3 },
    ...blogPosts.map((p) => ({
      url: `${BASE}/blog/${p.slug}/`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
