import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/jasa", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/projek", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/aboutus", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contactus", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const now = new Date();

  return routes.map((route) => ({
    url: `${company.siteUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
