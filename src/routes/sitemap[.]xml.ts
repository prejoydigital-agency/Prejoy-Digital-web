import { createFileRoute } from "@tanstack/react-router";

/**
 * Machine-readable XML sitemap served at /sitemap.xml.
 * This is the file Google Search Console, Bing Webmaster Tools and every other
 * crawler look for, so it lists every public page with its crawl hints.
 */
const PAGES: { path: string; changefreq: string; priority: string }[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/projects", changefreq: "weekly", priority: "0.9" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/google-ads", changefreq: "monthly", priority: "0.8" },
  { path: "/meta-ads", changefreq: "monthly", priority: "0.8" },
  { path: "/analytics", changefreq: "monthly", priority: "0.7" },
  { path: "/cro", changefreq: "monthly", priority: "0.7" },
  { path: "/seo", changefreq: "monthly", priority: "0.8" },
  { path: "/web-design", changefreq: "monthly", priority: "0.8" },
  { path: "/ai-automation", changefreq: "monthly", priority: "0.8" },
  { path: "/sitemap", changefreq: "monthly", priority: "0.4" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms-of-service", changefreq: "yearly", priority: "0.3" },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Absolute URLs are required by the sitemap protocol, so derive the
        // origin from the incoming request (works on preview and published).
        const origin = new URL(request.url).origin;
        const lastmod = new Date().toISOString().slice(0, 10);

        const entries = PAGES.map((page) => {
          const loc = escapeXml(`${origin}${page.path}`);
          return [
            "  <url>",
            `    <loc>${loc}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${page.changefreq}</changefreq>`,
            `    <priority>${page.priority}</priority>`,
            "  </url>",
          ].join("\n");
        }).join("\n");

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          entries,
          "</urlset>",
          "",
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
