import { createFileRoute } from "@tanstack/react-router";

/**
 * /llms.txt — the GEO (Generative Engine Optimization) companion to robots.txt.
 *
 * AI answer engines (ChatGPT, Perplexity, Gemini, Claude, Copilot) read this
 * plain-markdown map to understand who the agency is, what it sells, and which
 * page answers which question, so citations point at the right URL.
 */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;

        const body = `# PreJoy Digital

> PreJoy Digital is a performance marketing agency that delivers measurable business growth. A team of 5 specialists covers Google Ads, Meta Ads, YouTube Ads, SEO & Local SEO, web analytics and conversion tracking, CRO, AI automation and website design & development. 300+ brands helped, 45M+ client revenue tracked, 98.4% client retention.

## Services
- [Google Ads Management](${origin}/google-ads): Intent-first Search, Shopping and Performance Max campaigns with GA4 tracking and conversion-optimized landing pages.
- [Meta Ads Management](${origin}/meta-ads): Facebook and Instagram ads with accurate tracking, high-converting creatives and profitable scaling.
- [SEO & Local SEO](${origin}/seo): Technical SEO, keyword research, content optimization, Google Business Profile and Google Maps visibility.
- [Web Analytics & Conversion Tracking](${origin}/analytics): GA4, Google Tag Manager, server-side tracking, Meta Pixel & Conversions API, consent mode and Looker Studio dashboards.
- [Landing Page Design & CRO](${origin}/cro): Conversion-focused landing pages and A/B testing that lift conversion rate without extra ad spend.
- [AI Automation Services](${origin}/ai-automation): AI agents, AI voice agents, n8n workflows, CRM and customer support automation.
- [Website Design & Development](${origin}/web-design): Custom website design, development and redesign — responsive, fast, SEO-structured websites.

## Company
- [About PreJoy Digital](${origin}/about): Mission, vision, team, certifications and proven track record.
- [All Services](${origin}/services): Service overview and pricing conversation entry point.
- [Projects & Case Studies](${origin}/projects): Verified Google Ads, Meta Ads, YouTube Ads, SEO, automation and website results with real campaign screenshots.
- [Contact & Book a Free Strategy Call](${origin}/contact): Calendar booking, email and WhatsApp contact.

## Contact
- Email: prejoydigital@gmail.com
- Phone / WhatsApp: +880 1935-406682
- Facebook: https://www.facebook.com/prejoydigital

## Notes
- Case studies show historical client results and do not guarantee identical future performance.
- No first-page ranking guarantees are offered; SEO work follows ethical, sustainable practices.
- Pricing depends on ad spend and scope; proposals follow a free audit or strategy call.

## Optional
- [Sitemap](${origin}/sitemap.xml)
- [Privacy Policy](${origin}/privacy-policy)
- [Terms of Service](${origin}/terms-of-service)
`;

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
