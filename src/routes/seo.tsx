import React, { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { ProcessSection } from "@/components/ui/ProcessSection";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { ServiceProjectsSection } from "@/components/ui/ServiceProjectsSection";
import {
  breadcrumbSchema,
  canonicalLink,
  faqPageSchema,
  jsonLdScript,
  serviceSchema,
} from "@/lib/structured-data";
import { SEO_FAQS } from "@/data/seoFaqs";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  Plus,
  Minus,
  SearchX,
  MapPinOff,
  Crosshair,
  Bug,
  PenLine,
  Store,
  ListX,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/seo")({
  head: () => ({
    meta: [
      { title: "SEO & Local SEO Services | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "Dominate search results & local markets with strategic SEO — technical optimization, keyword research, content optimization, and Google Business Profile management.",
      },
      { property: "og:title", content: "SEO & Local SEO Services | PreJoy Digital Agency" },
      {
        property: "og:description",
        content:
          "Comprehensive SEO & Local SEO strategies that increase visibility, attract qualified organic traffic, and grow your business across search engines and local markets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/seo")],
    scripts: [
      jsonLdScript(
        serviceSchema({
          name: "SEO & Local SEO",
          serviceType: "Search engine optimization",
          description:
            "Technical SEO, keyword research, content optimization, Google Business Profile management and local search visibility.",
          path: "/seo",
        }),
      ),
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "SEO & Local SEO", path: "/seo" },
        ]),
      ),
      jsonLdScript(faqPageSchema(FAQS)),
    ],
  }),
  component: SeoPage,
});

const PROBLEMS = [
  {
    num: "1",
    icon: SearchX,
    title: "Low Search Engine Visibility",
    desc: "Your website struggles to appear in relevant Google search results, making it difficult for potential customers to discover your products and services.",
  },
  {
    num: "2",
    icon: MapPinOff,
    title: "Poor Google Maps Rankings",
    desc: "Your business does not appear prominently in local search results, allowing nearby competitors to capture valuable customer opportunities.",
  },
  {
    num: "3",
    icon: Crosshair,
    title: "Targeting the Wrong Keywords",
    desc: "Without proper keyword research, your website attracts irrelevant visitors instead of people actively searching for your services.",
  },
  {
    num: "4",
    icon: Bug,
    title: "Technical SEO Problems",
    desc: "Broken links, indexing issues, slow loading speeds, and poor website structures can prevent search engines from properly crawling and understanding your website.",
  },
  {
    num: "5",
    icon: PenLine,
    title: "Weak Content & On-Page Optimization",
    desc: "Poorly optimized page titles, meta descriptions, headings, and website content limit your ability to rank for relevant searches.",
  },
  {
    num: "6",
    icon: Store,
    title: "Incomplete Google Business Profile",
    desc: "Missing business information, incorrect categories, outdated details, and limited customer reviews can weaken your local online presence.",
  },
  {
    num: "7",
    icon: ListX,
    title: "Inconsistent Business Listings",
    desc: "Different business names, addresses, and phone numbers across online directories can create confusion and affect your local search consistency.",
  },
  {
    num: "8",
    icon: TrendingDown,
    title: "Competitors Outranking Your Business",
    desc: "Your competitors attract more organic traffic and local customers because of stronger content, better optimization, and greater online prominence.",
  },
];

const FIX_POINTS = [
  "Technical fixes and keyword strategy that lift organic visibility",
  "Optimized Google Business Profile and citations for local dominance",
  "Transparent reporting on rankings, traffic, and customer actions",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "SEO Audit & Website Analysis",
    desc: "We conduct a comprehensive SEO audit to identify technical issues, content gaps, keyword opportunities, and optimization problems affecting your website's search performance.",
    tag: "Complete SEO Health Check",
  },
  {
    num: "2",
    title: "Keyword Research & Search Strategy",
    desc: "We identify relevant industry keywords, high-intent search terms, and location-based keywords to help your business reach customers actively searching for your products and services.",
    tag: "Strategic Keyword Targeting",
  },
  {
    num: "3",
    title: "On-Page SEO Optimization",
    desc: "We optimize page titles, meta descriptions, heading structures, website content, image attributes, and internal linking to improve search relevance and website structure.",
    tag: "Search-Friendly Website Structure",
  },
  {
    num: "4",
    title: "Technical SEO Optimization",
    desc: "We improve website crawling, indexing, XML sitemaps, robots.txt, canonical tags, structured data, and Core Web Vitals where applicable to build a strong technical SEO foundation.",
    tag: "Strong Technical Foundation",
  },
  {
    num: "5",
    title: "Google Business Profile Optimization",
    desc: "We optimize your Google Business Profile with accurate business information, relevant categories, service descriptions, photos, and other important profile elements to strengthen your local online presence.",
    tag: "Optimized Google Business Profile",
  },
  {
    num: "6",
    title: "Google Maps & Local SEO Optimization",
    desc: "We implement location-focused SEO strategies to improve your business's visibility in Google Maps and local search results, helping nearby customers discover your services.",
    tag: "Stronger Local Search Visibility",
  },
  {
    num: "7",
    title: "Local Citation & Business Listing Management",
    desc: "We build and manage consistent business listings across relevant online directories and local platforms to strengthen your business information and local presence.",
    tag: "Consistent Business Information",
  },
  {
    num: "8",
    title: "Content SEO & Location Page Optimization",
    desc: "We optimize existing website content and develop relevant service-area and location-specific pages to target industry-related and local search opportunities.",
    tag: "Relevant & Location-Focused Content",
  },
  {
    num: "9",
    title: "Off-Page SEO & Link Building",
    desc: "We develop ethical link-building strategies focused on relevant backlinks, local partnerships, brand mentions, and authority-building opportunities.",
    tag: "Stronger Online Authority",
  },
  {
    num: "10",
    title: "Review & Online Reputation Management",
    desc: "We help implement strategies for generating genuine customer reviews, responding to feedback, and maintaining a professional online reputation across relevant platforms.",
    tag: "Stronger Customer Trust",
  },
  {
    num: "11",
    title: "Competitor & Search Performance Analysis",
    desc: "We analyze competitor rankings, keyword opportunities, Google Business Profiles, content strategies, and local search presence to identify areas for improvement.",
    tag: "Competitive Search Insights",
  },
  {
    num: "12",
    title: "SEO Tracking & Performance Reporting",
    desc: "We monitor organic traffic, keyword visibility, search impressions, Google Business Profile performance, and relevant customer actions using tools such as Google Search Console and Google Analytics 4.",
    tag: "Transparent Performance Reporting",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "SEO Audit & Keyword Research",
    desc: "We analyze your website, Google Business Profile, technical SEO health, competitors, existing keyword performance, and local search opportunities.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "SEO Strategy & Foundation Optimization",
    desc: "We develop a customized SEO roadmap and optimize website structure, metadata, content, keywords, Google Business Profile, and essential technical elements.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 4",
    title: "Content & Local Authority Building",
    desc: "We improve website content, optimize location-specific pages, manage relevant citations, and implement ethical link-building and local visibility strategies.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Monitoring, Reporting & Continuous Growth",
    desc: "We track organic search performance, local visibility, keyword rankings, website traffic, and customer actions while continuously improving the SEO strategy based on performance data.",
  },
];

const FAQS = SEO_FAQS;

function SeoPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* 1. Hero — matches the Google Ads / Meta Ads / AI Automation / Web Design page design */}
      <section className="relative flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-8 sm:pb-10">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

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
            <Link
              to="/services"
              className="text-slate-600 hover:text-slate-900 transition-colors duration-150"
            >
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">SEO &amp; Local SEO</span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <TrendingUp className="w-5 h-5 text-sky-600" />
              <span>SEO &amp; Local SEO Services</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Dominate Search Results &amp; Local Markets With{" "}
              <span className="text-blue-600 font-extrabold">Strategic SEO Solutions</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Increase your online visibility, attract qualified organic traffic, and connect with
              customers searching for your services. Our comprehensive SEO and Local SEO strategies
              combine technical optimization, keyword research, content optimization, and Google
              Business Profile management to help your business grow across search engines and local
              markets.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="mt-5 sm:mt-6 flex flex-row flex-wrap items-center gap-2 sm:gap-4"
            >
              <ExpandButton to="/contact" variant="orange" size="lg">
                Book a Free Strategy Call
              </ExpandButton>
              <ExpandButton to="/contact" variant="secondary" size="lg">
                Get a Free SEO Audit
              </ExpandButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. The Real Problem — 8 problem cards */}
      <section className="py-[50px] sm:py-[60px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header — badge + title left, description right (same line on desktop);
              stacked & centered one-by-one on mobile */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>The Real Problem</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                <span className="block">Is Your Business Invisible Where</span>
                <span className="block">
                  Your Customers Are <span className="text-[#fe7304]">Searching?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Having a website or Google Business Profile is not enough if potential customers
              cannot find your business online. Poor search visibility, technical SEO issues, weak
              content, and an unoptimized local presence can cause you to lose valuable traffic and
              customers to competitors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {PROBLEMS.map((p, idx) => {
              const Icon = p.icon;
              // Cards 1 & 4 stay in the dark version permanently (no hover needed)
              const isDark = idx === 0 || idx === 3;
              return (
                <motion.div
                  key={p.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className={`group relative flex gap-4 sm:gap-5 rounded-[20px] border p-5 sm:p-6 overflow-hidden transition-colors duration-300 ${
                    isDark
                      ? "border-[#0d1a2b] bg-[#0d1a2b]"
                      : "border-slate-200 bg-[#f8fafc] hover:border-[#0d1a2b] hover:bg-[#0d1a2b]"
                  }`}
                >
                  {/* Big watermark number — right-aligned, oversized */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-1 right-4 font-heading font-extrabold text-[122px] sm:text-[150px] leading-none tabular-nums select-none pointer-events-none transition-colors duration-300 ${
                      isDark ? "text-white/20" : "text-slate-900/20 group-hover:text-white/20"
                    }`}
                  >
                    {p.num}
                  </span>

                  {/* Icon */}
                  <div className="shrink-0">
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] border flex items-center justify-center transition-colors duration-300 ${
                        isDark
                          ? "bg-[#fe7304] border-[#fe7304]"
                          : "bg-white border-slate-200 group-hover:bg-[#fe7304] group-hover:border-[#fe7304]"
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 sm:w-[22px] sm:h-[22px] transition-colors duration-300 ${
                          isDark ? "text-white" : "text-[#fe4800] group-hover:text-white"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Copy */}
                  <div className="flex-1 pr-8 sm:pr-16">
                    <h3
                      className={`font-heading font-bold text-base sm:text-lg tracking-tight transition-colors duration-300 ${
                        isDark ? "text-white" : "text-[#0d1a2b] group-hover:text-white"
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm font-body leading-relaxed transition-colors duration-300 ${
                        isDark ? "text-slate-300" : "text-slate-600 group-hover:text-slate-300"
                      }`}
                    >
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* PreJoy fix banner — dark navy strip under the problem cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
            className="mt-6 sm:mt-8 rounded-[24px] bg-[#0d1a2b] overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 p-6 sm:p-9 lg:p-10">
              {/* Left — eyebrow, title, description */}
              <div>
                <div className="inline-flex items-center gap-2.5 text-[11px] font-heading font-bold uppercase tracking-[0.18em] text-[#fe7304]">
                  <span className="h-px w-7 bg-[#fe7304]/70" aria-hidden="true" />
                  <span>The PreJoy Growth Framework</span>
                </div>
                <h3 className="mt-3 font-heading font-extrabold text-[24px] sm:text-[28px] lg:text-[30px] leading-[1.15] tracking-tight text-white">
                  How <span className="text-[#fe7304]">PreJoy Digital</span> Fixes This
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-slate-300 font-body leading-relaxed max-w-md">
                  We fix the technical foundation first, then build the content, keyword, and local
                  search strategy around how your customers actually search — so your business shows
                  up in organic results, Google Maps, and the moments that win customers.
                </p>
              </div>

              {/* Right — checklist + CTA */}
              <div className="flex flex-col justify-center gap-5">
                <ul className="space-y-3">
                  {FIX_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-white font-body"
                    >
                      <Check className="w-4 h-4 mt-0.5 text-[#fe7304] shrink-0 stroke-[2.5]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <ExpandButton to="/contact" variant="orange" size="lg">
                    Get My Free SEO Audit
                  </ExpandButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. What We Deliver — 12 deliverable cards */}
      <section className="py-[50px] sm:py-[60px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>What We Deliver</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                Comprehensive <span className="text-[#fe7304]">SEO &amp; Local SEO Services</span>{" "}
                for Sustainable Growth
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              From organic search optimization to Google Maps visibility, we manage every important
              aspect of your search presence to help your business reach the right audience and
              attract more qualified customers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {DELIVERABLES.map((d) => (
              <div
                key={d.num}
                className="flex flex-col h-full bg-white rounded-[20px] p-2.5 border border-slate-300 shadow-2xs"
              >
                {/* Number header */}
                <div className="flex items-center justify-between px-2 pt-2 pb-1">
                  <span className="font-heading font-extrabold text-[26px] sm:text-[30px] leading-none text-[#fe7304] tabular-nums select-none">
                    {d.num}
                  </span>
                </div>

                {/* Content */}
                <div className="px-2 pt-2 pb-2 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-blue-600 tracking-tight">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                    {d.desc}
                  </p>
                </div>

                {/* Tag footer */}
                <div className="px-2 pt-3 pb-2 border-t border-slate-100 mt-auto">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 stroke-[2.4]" />
                    <span className="text-xs font-heading font-semibold text-slate-700">
                      {d.tag}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Projects — SEO portfolio (home page design) */}
      <ServiceProjectsSection categories={["seo"]} idPrefix="seo-proj" />

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="Our Process"
        bg="bg-white"
        align="split"
        description="From website analysis to local search optimization, we follow a structured, data-driven approach to improve your organic visibility and strengthen your local presence."
        title={
          <>
            Our Proven 4-Step SEO
            <span className="block text-[#fe7304]">Growth Process</span>
          </>
        }
        steps={PROCESS_STEPS}
      />

      {/* 5. FAQ — 11 questions */}
      <section className="py-[50px] sm:py-[60px] bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left column */}
            <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>FAQ</span>
              </div>

              <h2 className="mt-4 font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] text-slate-900 tracking-tight">
                Frequently Asked Questions About{" "}
                <span className="text-[#fe7304]">SEO &amp; Local SEO Services</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Everything you need to know before investing in SEO — from timelines and local
                rankings to keyword research, reporting, and ongoing management.
              </p>

              <div className="mt-6 sm:mt-8">
                <ExpandButton to="/contact" variant="orange" size="sm">
                  Book a Free Strategy Call
                </ExpandButton>
              </div>
            </div>

            {/* Right column — accordion */}
            <div className="lg:col-span-7 rounded-[26px] border border-slate-200/70 bg-white p-3 sm:p-5 shadow-xs">
              <div className="flex flex-col gap-3">
                {FAQS.map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-[16px] border border-slate-200/80 bg-[#f8fafc] shadow-2xs transition-colors duration-200"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer focus:outline-none"
                      >
                        <div className="flex items-center gap-3 sm:gap-4 flex-1">
                          <span className="font-mono text-sm sm:text-base font-semibold text-[#ef7d0a] shrink-0 select-none">
                            {String(item.id).padStart(2, "0")}
                          </span>
                          <span className="font-heading font-bold text-base sm:text-lg text-slate-900 leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                            isOpen
                              ? "bg-[#ef7d0a]/10 text-[#ef7d0a]"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <motion.div
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                              className="px-4 pb-5 sm:px-5 sm:pb-6 pt-3 text-sm sm:text-base font-body text-slate-600 leading-relaxed border-t border-slate-100/80 pl-11 sm:pl-14"
                            >
                              {item.answer}
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pre-footer CTA — same design as the homepage pre-footer */}
      <PreFooterCTA
        badge="Let's Build Together"
        title={
          <>
            Ready to Get Found on Google &amp;{" "}
            <span className="text-[#fe7304]">Attract More Customers?</span>
          </>
        }
        description="Build a stronger online presence, improve your search visibility, and connect with customers actively looking for your services. Our comprehensive SEO and Local SEO solutions help your business compete in both organic search results and local markets."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Get a Free SEO Audit"
        secondaryButtonTo="/contact"
      />
    </Layout>
  );
}

export default SeoPage;
