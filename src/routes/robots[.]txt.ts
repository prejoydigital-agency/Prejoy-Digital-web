import { createFileRoute } from "@tanstack/react-router";

/**
 * robots.txt served dynamically so the `Sitemap:` directive always points at
 * the absolute /sitemap.xml URL of whichever domain the site is running on.
 */
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;

        const body = [
          "User-agent: *",
          "Allow: /",
          "",
          "# Search crawlers",
          "User-agent: Googlebot",
          "Allow: /",
          "",
          "User-agent: Bingbot",
          "Allow: /",
          "",
          "User-agent: Twitterbot",
          "Allow: /",
          "",
          "User-agent: facebookexternalhit",
          "Allow: /",
          "",
          "# AI answer engines (GEO / AEO) — allowed so our services and case",
          "# studies can be cited with the correct source URL.",
          "User-agent: GPTBot",
          "Allow: /",
          "",
          "User-agent: OAI-SearchBot",
          "Allow: /",
          "",
          "User-agent: ChatGPT-User",
          "Allow: /",
          "",
          "User-agent: ClaudeBot",
          "Allow: /",
          "",
          "User-agent: PerplexityBot",
          "Allow: /",
          "",
          "User-agent: Google-Extended",
          "Allow: /",
          "",
          "User-agent: Applebot-Extended",
          "Allow: /",
          "",
          "User-agent: CCBot",
          "Allow: /",
          "",
          `Sitemap: ${origin}/sitemap.xml`,
          `# AI-readable site summary: ${origin}/llms.txt`,
          "",
        ].join("\n");

        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
