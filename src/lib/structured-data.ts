/**
 * Structured data (JSON-LD) builders for the three search surfaces we care about:
 *
 * - SEO  → classic Google/Bing rich results (Organization, Service, Breadcrumbs)
 * - AEO  → answer engines that quote FAQ blocks directly (FAQPage)
 * - GEO  → generative/AI engines that read entity + offer data (Organization,
 *          WebSite, knowsAbout, sameAs) and the /llms.txt summary
 *
 * Every builder returns a plain object; `jsonLdScript()` wraps it for the
 * TanStack `head().scripts` array so the markup is server-rendered.
 */

export type JsonLd = Record<string, unknown>;

export const ORG_NAME = "PreJoy Digital";
export const ORG_LEGAL_NAME = "PreJoy Digital LLC";
export const ORG_EMAIL = "prejoydigital@gmail.com";
export const ORG_PHONE = "+8801935406682";
export const ORG_PHONE_DISPLAY = "+880 1935-406682";
export const ORG_FACEBOOK = "https://www.facebook.com/prejoydigital";
export const ORG_WHATSAPP =
  "https://wa.me/8801935406682?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project.";

export const ORG_DESCRIPTION =
  "PreJoy Digital is a performance marketing agency delivering measurable business growth through Google Ads, Meta Ads, SEO & Local SEO, web analytics, CRO, AI automation and website design & development.";

export const ORG_SERVICES = [
  "Google Ads Management",
  "Meta Ads Management",
  "YouTube Ads",
  "SEO & Local SEO",
  "Web Analytics & Conversion Tracking",
  "Conversion Rate Optimization (CRO)",
  "AI Automation & AI Agents",
  "Website Design & Development",
];

/** Wraps a JSON-LD object for `head().scripts`. */
export function jsonLdScript(data: JsonLd) {
  return {
    type: "application/ld+json",
    children: JSON.stringify(data),
  };
}

/** Canonical link for a route path (relative, resolved against the live origin). */
export function canonicalLink(path: string) {
  return { rel: "canonical", href: path };
}

export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "/#organization",
    name: ORG_NAME,
    legalName: ORG_LEGAL_NAME,
    url: "/",
    description: ORG_DESCRIPTION,
    email: ORG_EMAIL,
    telephone: ORG_PHONE,
    areaServed: "Worldwide",
    sameAs: [ORG_FACEBOOK, ORG_WHATSAPP],
    knowsAbout: ORG_SERVICES,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: ORG_EMAIL,
        telephone: ORG_PHONE,
        availableLanguage: ["English"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Performance marketing services",
      itemListElement: ORG_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service },
      })),
    },
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "/#website",
    name: ORG_NAME,
    url: "/",
    inLanguage: "en",
    publisher: { "@id": "/#organization" },
  };
}

export function serviceSchema(opts: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.path,
    provider: {
      "@type": "Organization",
      "@id": "/#organization",
      name: ORG_NAME,
      url: "/",
    },
    areaServed: "Worldwide",
    audience: { "@type": "BusinessAudience", audienceType: "Growing brands and businesses" },
  };
}

export function faqPageSchema(items: { question: string; answer: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path,
    })),
  };
}

/**
 * Shared head builder for a dedicated service page: title/description/OG meta,
 * canonical, Service + FAQPage + BreadcrumbList JSON-LD.
 */
export function servicePageHead(opts: {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  path: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  breadcrumbName?: string;
  faqs?: { question: string; answer: string }[];
}) {
  const ogTitle = opts.ogTitle ?? opts.title;
  const ogDescription = opts.ogDescription ?? opts.description;

  const scripts = [
    jsonLdScript(
      serviceSchema({
        name: opts.serviceName,
        serviceType: opts.serviceType,
        description: opts.serviceDescription,
        path: opts.path,
      }),
    ),
    jsonLdScript(
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: opts.breadcrumbName ?? opts.serviceName, path: opts.path },
      ]),
    ),
  ];

  if (opts.faqs && opts.faqs.length > 0) {
    scripts.push(jsonLdScript(faqPageSchema(opts.faqs)));
  }

  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: ORG_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
    ],
    links: [canonicalLink(opts.path)],
    scripts,
  };
}
