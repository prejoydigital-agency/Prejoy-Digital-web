import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, canonicalLink, jsonLdScript } from "@/lib/structured-data";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowRight,
  Check,
  BarChart3,
  Filter,
  TrendingUp,
  Code2,
  Bot,
  Users,
  Briefcase,
  Trophy,
  Award,
} from "lucide-react";
import { GoogleIcon, MetaIcon } from "@/components/ui/CoreServicesSection";
import { TestimonialsSection } from "@/components/ui/TestimonialsSection";
import { AnimatedStatsGrid } from "@/components/ui/AnimatedStatsGrid";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "Google Ads, Facebook & Instagram Ads, Web Analytics & Tracking, Landing Pages & CRO, and Website Development — engineered for profitable growth.",
      },
      { property: "og:title", content: "Our Services | PreJoy Digital Agency" },
      {
        property: "og:description",
        content: "Full-funnel digital marketing services built to drive measurable revenue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/services")],
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]),
      ),
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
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
  },
  {
    id: "ai-automation",
    badge: "AI AUTOMATION",
    icon: <Bot className="w-6 h-6" />,
    iconBg: "bg-white",
    iconColor: "text-violet-600",
    title: "Automate Your Marketing With AI",
    description:
      "AI agents, chatbots and workflow automation that qualify leads, follow up instantly, and remove the manual busywork from your funnel.",
    features: [
      "AI chatbots & lead qualification",
      "CRM & email workflow automation",
      "AI content & reporting pipelines",
    ],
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
  },
];

/** Same four metrics and card design as the About Us page track record grid. */
const STATS = [
  { value: "5", label: "Specialists On Your Account", icon: Users, tone: "dark" as const },
  { value: "300+", label: "Brands Helped Worldwide", icon: Briefcase, tone: "light" as const },
  { value: "45M+", label: "Client Revenue Tracked", icon: Trophy, tone: "orange" as const },
  { value: "98.4%", label: "Client Retention Rate", icon: Award, tone: "dark" as const },
];

/** Maps a service card id to its dedicated page (falls back to /services). */
function serviceLink(id: string) {
  if (id === "google-ads") return "/google-ads";
  if (id === "facebook-instagram-ads") return "/meta-ads";
  if (id === "ai-automation") return "/ai-automation";
  if (id === "web-design-development") return "/web-design";
  if (id === "seo-ai-search") return "/seo";
  if (id === "web-analytics-tracking") return "/analytics";
  if (id === "landing-pages-cro") return "/cro";
  return "/services";
}

function ServicesPage() {
  return (
    <Layout>
      {/* 1. Hero — matches Our Project page design, 400px desktop */}
      <section className="relative flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-8 sm:pb-10">
        {/* Full-bleed orange background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between h-full">
          {/* Breadcrumb */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="pt-[20px] flex items-center gap-1.5 text-xs sm:text-[13px] font-heading font-medium text-slate-600"
          >
            <Link
              to="/"
              className="text-slate-600 hover:text-slate-900 transition-colors duration-150"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">Our Services</span>
          </motion.nav>

          {/* Hero Main — title left, metric cards right */}
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-2 sm:pt-4">
            <div className="lg:col-span-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
              >
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>Our Services</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
                className="font-heading font-extrabold text-[26px] sm:text-[36px] md:text-[42px] lg:text-[48px] tracking-tight text-slate-900 leading-[1.12]"
              >
                Full-Funnel Growth Services{" "}
                <span className="text-blue-600 font-extrabold">Engineered for Profit.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-2 sm:mt-2.5 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
              >
                From the first click to the final sale — every service is built to drive measurable
                revenue, not vanity metrics.
              </motion.p>
            </div>

            {/* Metric cards — identical design to the About Us track record cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="lg:col-span-6"
            >
              <AnimatedStatsGrid stats={STATS} staticLayout />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Services Grid — matches the Our Project card style */}
      <section className="py-[50px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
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
                      <li
                        key={fIdx}
                        className="flex items-center text-xs text-slate-700 font-normal"
                      >
                        <Check className="w-3.5 h-3.5 text-blue-600 mr-2 shrink-0 stroke-[2.2]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA footer — no divider, orange arrow button bottom-right */}
                <div className="px-2 pt-3 pb-2 mt-auto flex items-center justify-between gap-2">
                  <Link
                    to={serviceLink(service.id)}
                    className="text-xs font-heading font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    Learn more
                  </Link>
                  <Link
                    to={serviceLink(service.id)}
                    aria-label={`Go to ${service.badge} service page`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#fe7304] text-white shadow-sm transition-all duration-300 hover:bg-[#e06200] group-hover:scale-110 group-hover:translate-x-0.5"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Client Stories — same testimonials section as the homepage */}
      <TestimonialsSection />

      {/* 5. Pre-footer CTA — same design as the homepage pre-footer */}
      <PreFooterCTA
        badge="Let's Build Together"
        title={
          <>
            Ready to Engineer <span className="text-[#fe7304]">Your Growth?</span>
          </>
        }
        description="Book a complimentary 30-minute funnel audit. We'll identify the highest-ROI opportunity for your business."
        buttonText="Start Your Project"
        buttonTo="/contact"
      />
    </Layout>
  );
}
