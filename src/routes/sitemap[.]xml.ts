import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { DOMAINS } from "@/lib/site-data";

// Primary domain (switch to the .org once it is live).
const BASE_URL = "https://groupesiatengineering.company";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/a-propos", changefreq: "monthly", priority: "0.8" },
          { path: "/savoir-faire", changefreq: "monthly", priority: "0.9" },
          { path: "/contact", changefreq: "yearly", priority: "0.7" },
          { path: "/realisations", changefreq: "monthly", priority: "0.8" },
          { path: "/carriere", changefreq: "monthly", priority: "0.6" },
          ...DOMAINS.map((d) => ({
            path: `/savoir-faire/${d.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
