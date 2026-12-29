import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://senangplanners.my").replace(/\/+$/, "");
  const routes = [
    { path: "/", priority: 1 },
    { path: "/services/", priority: 0.7 },
    { path: "/gallery/", priority: 0.7 },
    { path: "/vibe-check/", priority: 0.6 },
    { path: "/packages/", priority: 0.7 },
    { path: "/booking/", priority: 0.8 },
    { path: "/contact/", priority: 0.6 },
  ];

  return routes.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
