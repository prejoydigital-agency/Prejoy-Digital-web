import React from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BarChart3, Filter, TrendingUp, Code2, Check, ArrowRight } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { GoogleIcon, MetaIcon } from "@/components/ui/ServiceIcons";

export { GoogleIcon, MetaIcon };

export interface ServiceCardData {
  id: string;
  badge: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  features: string[];
  link: string;
}

const SERVICES: ServiceCardData[] = [
  {
    id: "google-ads",
    badge: "GOOGLE ADS",
    icon: <GoogleIcon className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-sky-600",
    title: "More Sales & Qualified Leads From Google",
    description:
      "Search, Shopping, Performance Max and YouTube campaigns managed by certified specialists, built around profit — not clicks.",
    features: [
      "Search, Shopping & Performance Max",
      "Negative keywords & bid strategy",
      "Weekly optimization and reporting",
    ],
    link: "/google-ads",
  },
  {
    id: "facebook-instagram-ads",
    badge: "META ADS",
    icon: <MetaIcon className="w-7 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-blue-600",
    title: "Scale Profitably on Facebook & Instagram",
    description:
      "Full-funnel Meta campaigns with a creative testing system and Conversions API, so ads keep converting after iOS 14.",
    features: [
      "Prospecting, retargeting & Advantage+",
      "Creative & angle testing",
      "Meta Pixel + Conversions API",
    ],
    link: "/meta-ads",
  },
  {
    id: "web-analytics-tracking",
    badge: "ANALYTICS",
    icon: <BarChart3 className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-cyan-600",
    title: "Know Exactly What Your Marketing Delivers",
    description:
      "GA4, Google Tag Manager, server-side tracking and offline conversions, so every lead, call and sale is measured accurately.",
    features: [
      "GA4 & Google Tag Manager setup",
      "Server-side tracking (Stape) & CAPI",
      "Offline & CRM conversion import",
    ],
    link: "/services",
  },
  {
    id: "landing-pages-cro",
    badge: "CRO",
    icon: <Filter className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-teal-600",
    title: "Turn More Clicks Into Customers",
    description:
      "Fast, conversion-focused landing pages and A/B testing that lift your conversion rate without raising your ad spend.",
    features: [
      "Message-matched landing pages",
      "A/B testing & heatmaps",
      "Sub-second, mobile-first builds",
    ],
    link: "/services",
  },
  {
    id: "seo-ai-search",
    badge: "SEO & AI",
    icon: <TrendingUp className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-sky-600",
    title: "Rank on Google and in AI Search Answers",
    description:
      "Technical, on-page and off-page SEO plus generative engine optimization (GEO) for traffic that compounds every month.",
    features: [
      "Technical SEO audit & fixes",
      "Content & keyword strategy",
      "Local SEO & link building",
    ],
    link: "/services",
  },
  {
    id: "web-design-development",
    badge: "WEB DEV",
    icon: <Code2 className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-indigo-600",
    title: "Fast Websites Built to Convert",
    description:
      "Modern, mobile-first websites on WordPress, Next.js or Astro — 90+ PageSpeed, SEO-ready and tracking-ready from day one.",
    features: ["Custom UI/UX design", "WordPress, Next.js or Astro", "SEO & tracking built in"],
    link: "/services",
  },
];

export function CoreServicesSection() {
  return (
    <section className="relative py-[50px] bg-[#f8fafc]/80 overflow-hidden">
      {/* Soft atmospheric gradient accents */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-sky-100/40 via-blue-50/20 to-transparent blur-3xl opacity-70"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header — badge on left, title on right */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8 mb-10 sm:mb-14">
          {/* Pill Badge with Orange Dot — left side */}
          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
            <span>Our Services</span>
          </div>

          {/* Title — right side, right-aligned; 3-line on mobile */}
          <h2 className="font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] tracking-tight text-center sm:text-right text-[#0d1a2b] sm:ml-auto">
            <span className="block">Everything You Need</span>
            <span className="block">to Grow — From the First</span>
            <span className="block">
              Click to the <span className="text-[#fe7304]">Final Sale</span>
            </span>
          </h2>
        </div>

        {/* 3x2 Service Cards Grid — matching the Services page card style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="group flex flex-col h-full bg-white rounded-[20px] p-2.5 border border-slate-200 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-md"
            >
              {/* Icon + Badge header */}
              <div className="flex items-center gap-2.5 px-2 pt-2 pb-1">
                <div
                  className={`flex h-[46px] w-[46px] items-center justify-center rounded-2xl ${service.iconBg} border border-slate-200/80 ${service.iconColor} transition-transform duration-300 group-hover:scale-110 shrink-0`}
                >
                  {service.icon}
                </div>
                <span className="text-[21px] font-heading font-bold text-[#2563eb] tracking-wider uppercase">
                  {service.badge}
                </span>
              </div>

              {/* Content */}
              <div className="px-2 pt-3 pb-2 flex-1 flex flex-col">
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#0d1a2b] tracking-tight transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center text-xs text-slate-700 font-normal">
                      <Check className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0 stroke-[2.2]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA footer — no divider, orange arrow button bottom-right */}
              <div className="px-2 pt-3 pb-2 mt-auto flex items-center justify-between gap-2">
                <Link
                  to={service.link as any}
                  className="text-xs font-heading font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                  Learn more
                </Link>
                <Link
                  to={service.link as any}
                  aria-label={`Go to ${service.badge} service page`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fe7304] text-white shadow-sm transition-all duration-300 hover:bg-[#e06200] group-hover:scale-110 group-hover:translate-x-0.5"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Centered "See all services" Button — site ExpandButton style */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <ExpandButton to="/services" variant="orange" size="lg">
            See All Services
          </ExpandButton>
        </div>
      </div>
    </section>
  );
}

export default CoreServicesSection;
