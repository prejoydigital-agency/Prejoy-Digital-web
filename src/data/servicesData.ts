export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  benefits: string[];
  deliverables: string[];
  metrics: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "website-design",
    slug: "website-design",
    title: "Website Design",
    badge: "Conversion-Focused",
    shortDesc:
      "High-converting web experiences & landing pages engineered for maximum lead capture, velocity, and brand authority.",
    fullDesc:
      "We design and build fast, responsive, and visually striking websites and hyper-focused landing pages. Every layout is structured with behavioral psychology, heatmapped navigation, and frictionless user journeys to convert visitors into paying clients.",
    iconName: "Layout",
    benefits: [
      "Sub-second load times with clean modern architectures",
      "Mobile-first responsive UX tailored for high engagement",
      "Conversion-rate optimized wireframes & value proposition flow",
      "Built-in event tracking, form triggers, and booking hooks",
    ],
    deliverables: [
      "Custom responsive design & prototyping",
      "Conversion landing pages & lead magnets",
      "Performance optimization & accessibility",
      "Interactive booking & lead capture systems",
    ],
    metrics: "Average +140% conversion lift across client redesigns",
  },
  {
    id: "seo",
    slug: "seo",
    title: "SEO",
    badge: "Technical & On-Page",
    shortDesc:
      "Comprehensive technical SEO, keyword dominance, and content strategies that drive sustainable organic revenue.",
    fullDesc:
      "Dominate search engine results pages through precision technical audits, core web vital optimization, keyword clustering, and authoritative backlink acquisition. We position your brand right where high-intent buyers are searching.",
    iconName: "Search",
    benefits: [
      "In-depth technical architecture & schema markup audits",
      "High-intent commercial keyword mapping",
      "Content velocity framework with competitor gap analysis",
      "Clean crawl budgets and zero technical indexation blockers",
    ],
    deliverables: [
      "Full technical audit & crawl health fix roadmap",
      "On-page metadata, semantic headers, and copy optimization",
      "Local SEO & Google Business Profile scaling",
      "Monthly transparent keyword ranking & revenue reports",
    ],
    metrics: "3.8x average organic traffic growth in 6 months",
  },
  {
    id: "aio",
    slug: "aio",
    title: "AIO",
    badge: "AI Search Optimization",
    shortDesc:
      "Pioneer search positioning for OpenAI ChatGPT, Perplexity, Google Gemini, and Claude conversational engines.",
    fullDesc:
      "The future of search is conversational. We optimize your brand knowledge graphs, entity citations, structured data, and source citations so AI models cite, summarize, and recommend your services over competitors.",
    iconName: "Bot",
    benefits: [
      "Entity graph mapping recognized by LLM web retrieval systems",
      "Perplexity, ChatGPT Search, and Gemini citation priming",
      "Semantic brand authority and authoritative reference generation",
      "Early-mover advantage in AI-driven search recommendations",
    ],
    deliverables: [
      "AI Knowledge Graph & Entity verification",
      "Synthesized Q&A structured schema implementation",
      "Citation ecosystem distribution & review velocity",
      "LLM query footprint & mention monitoring",
    ],
    metrics: "Ranked as primary recommendation in 80%+ targeted LLM queries",
  },
  {
    id: "google-ads",
    slug: "google-ads",
    title: "Google Ads",
    badge: "High-ROI PPC",
    shortDesc:
      "Search, Display, Performance Max, and YouTube campaigns engineered for profitable acquisition and transparent ROI.",
    fullDesc:
      "Capture immediate buyer intent with laser-targeted Google Search and Performance Max campaigns. We optimize bidding algorithms, negative keyword funnels, and high-converting ad copy to slash your Customer Acquisition Cost (CAC).",
    iconName: "Target",
    benefits: [
      "Target high-intent keywords that trigger instant buyer inquiries",
      "Aggressive negative keyword curation eliminating ad budget waste",
      "Continuous A/B copy and headline testing with smart bidding",
      "Direct integration with CRM and calendar appointment tracking",
    ],
    deliverables: [
      "Custom account structure & full campaign build-out",
      "High-converting ad copywriting & responsive asset groups",
      "Full conversion tracking and value-based bidding",
      "Weekly negative keyword pruning & budget optimization",
    ],
    metrics: "Average 4.2x ROAS generated for client campaigns",
  },
  {
    id: "meta-ads",
    slug: "meta-ads",
    title: "Meta Ads",
    badge: "Paid Social Acquisition",
    shortDesc:
      "Hyper-targeted Facebook & Instagram campaigns leveraging creative psychology and high-converting ad funnels.",
    fullDesc:
      "Stop the scroll with high-converting creative angles, direct-response video hooks, and dynamic audience retargeting. We turn cold social traffic into booked calls and qualified pipeline.",
    iconName: "TrendingUp",
    benefits: [
      "Direct-response visual creatives and engaging video hooks",
      "Lookalike and interest stacking engineered for Meta's Advantage+ algorithm",
      "Full-funnel remarketing targeting past visitors and warm leads",
      "CAPI (Conversions API) server-side tracking for accurate attribution",
    ],
    deliverables: [
      "Ad creative concepts, graphic assets, and copywriting",
      "Full campaign setup across Facebook, Instagram & Stories",
      "Conversions API & Pixel integration",
      "Daily creative fatigue testing and scaling protocols",
    ],
    metrics: "Generated over $12M+ in tracked revenue via Meta ads",
  },
];
