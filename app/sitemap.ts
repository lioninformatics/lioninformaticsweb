import type { MetadataRoute } from "next";

const baseUrl = "https://lioninformatics.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-07-07"),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `${baseUrl}/#productos`,
      lastModified: new Date("2026-07-07"),
      changeFrequency: "monthly",
      priority: 0.8
    },
    {
      url: `${baseUrl}/#contacto`,
      lastModified: new Date("2026-07-07"),
      changeFrequency: "monthly",
      priority: 0.7
    }
  ];
}
