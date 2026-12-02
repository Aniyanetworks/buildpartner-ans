import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

const base = `https://${company.domain}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, lastModified: new Date("2026-12-02") },
    {
      url: `${base}/privacy-policy`,
      lastModified: new Date("2026-09-24"),
    },
    {
      url: `${base}/terms`,
      lastModified: new Date("2026-09-24"),
    },
  ];
}
