import React, { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { MetaIcon } from "@/components/ui/CoreServicesSection";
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
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  Plus,
  Minus,
  Flame,
  BarChart3,
  TrendingDown,
  MousePointerClick,
} from "lucide-react";

export const Route = createFileRoute("/meta-ads")({
  head: () => ({
    meta: [
      { title: "Meta Ads Management | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "Turn Facebook & Instagram into a predictable revenue channel with data-driven Meta Ads management — accurate tracking, high-converting creatives, and profitable scaling.",
      },
      { property: "og:title", content: "Meta Ads Management | PreJoy Digital Agency" },
      {
        property: "og:description",
        content:
          "Result-driven Meta Ads management for eCommerce & lead gen brands ready to scale with high ROAS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/meta-ads")],
    scripts: [
      jsonLdScript(
        serviceSchema({
          name: "Meta Ads Management",
          serviceType: "Social media advertising",
          description:
            "Facebook and Instagram ads management with accurate tracking, high-converting creatives and profitable scaling.",
          path: "/meta-ads",
        }),
      ),
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Meta Ads", path: "/meta-ads" },
        ]),
      ),
      jsonLdScript(faqPageSchema(FAQS)),
    ],
  }),
  component: MetaAdsPage,
});

const PROBLEMS = [
  {
    num: "1",
    icon: Flame,
    title: "Ads That Stop Working Too Fast",
    desc: "Winning creatives burn out within days. Engagement drops, costs rise, and you're left guessing what to launch next.",
  },
  {
    num: "2",
    icon: BarChart3,
    title: "Numbers You Can't Trust",
    desc: "Pixel-only tracking misses real conversions, so reports look fine while revenue tells a different story. Meta's algorithm ends up optimizing on incomplete data.",
  },
  {
    num: "3",
    icon: TrendingDown,
    title: "Scaling That Breaks Performance",
    desc: "Raise the budget and results collapse. Without a proper structure, growth just means higher costs, not more profit.",
  },
  {
    num: "4",
    icon: MousePointerClick,
    title: "Traffic That Never Converts",
    desc: "Clicks and cheap leads look good in a dashboard, but weak offers and unprepared landing pages turn them into bounces instead of customers.",
  },
];

const FIX_POINTS = [
  "Server GTM + Cloud CAPI tracking with 9.0+ Match Quality",
  "UGC & hook-rate creative testing every 7 business days",
  "Consolidated campaign scaling architecture",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "Sales Ads & Lead Generation",
    desc: "Product feed optimization and dynamic retargeting that bring back shoppers who viewed or carted items, connected to your CRM so Meta learns from real closed deals, not just form fills.",
    tag: "Sales & Lead Quality",
  },
  {
    num: "2",
    title: "Pixel & Conversions API Tracking",
    desc: "Meta Pixel and server-side Conversions API setup with event deduplication and Event Match Quality improvements, so Meta receives accurate purchase and lead data and your reporting reflects real revenue.",
    tag: "Accurate Conversion Data",
  },
  {
    num: "3",
    title: "Budget Scaling & Campaign Structure",
    desc: "Controlled budget increases, CBO and ABO testing frameworks, and learning-phase protection so spend grows without CPA spikes.",
    tag: "Stable Scaling",
  },
  {
    num: "4",
    title: "Attribution & Incrementality Reporting",
    desc: "Revenue-focused dashboards that compare Meta data with your store and CRM data, so you see which campaigns truly drive sales.",
    tag: "Trusted Reporting",
  },
  {
    num: "5",
    title: "Ad Account Health & Compliance",
    desc: "Business Manager setup, domain verification, policy-safe ad copy, and payment and pixel hygiene that reduce rejections and account restrictions.",
    tag: "Account Protection",
  },
  {
    num: "6",
    title: "Reels, Video & Placement Strategy",
    desc: "Native Reels and Stories creative, hook-first video editing, and placement testing to capture cheaper attention where your audience actually scrolls.",
    tag: "Mobile-First Creative",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "Account & Tracking Audit",
    desc: "We review your ad account, past campaign data, creatives, and Pixel and CAPI setup to find exactly where the budget is being lost.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "Creative Strategy & Testing Plan",
    desc: "We build a testing plan with fresh hooks, offers, and formats designed around what your best customers respond to.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 4",
    title: "Funnel Setup & Go-Live",
    desc: "Prospecting, retargeting, and retention campaigns are built together so each stage supports the next.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Scale & Retention Strategy",
    desc: "We expand winning campaigns step by step and build retargeting that increases repeat purchases and customer lifetime value.",
  },
];

const FAQS = [
  {
    id: 1,
    question: "Can I hire you for Meta Ads only, or do you offer other services too?",
    answer:
      "Both are possible. You can start with Meta Ads management alone, or combine it with services like Google Ads, creative production, landing page design, and tracking setup. Because our team handles everything in house, your ads, creatives, and website work together instead of being split across different vendors.",
  },
  {
    id: 2,
    question: "Who will actually work on my account?",
    answer:
      "A dedicated team, not a single freelancer. Your account is handled by a media buyer, a creative strategist, and a tracking specialist, with a point of contact who keeps you updated. If one person is unavailable, your campaigns never stop.",
  },
  {
    id: 3,
    question: "Do you create the ad creatives, or do I need to provide them?",
    answer:
      "We can do either. Our team produces video, UGC-style, and static ads, including scripts and copy. If you already have creatives, we will test and improve them. You are never required to supply content before we begin.",
  },
  {
    id: 4,
    question: "How soon will I see results?",
    answer:
      "Early signals, such as cleaner tracking data and creative test results, usually appear in the first few weeks. Stronger gains in cost per acquisition and revenue build over the first two to three months as we test and scale. Timelines depend on your budget, offer, and industry, and we will set honest expectations from the start.",
  },
  {
    id: 5,
    question: "How do you handle tracking after iOS privacy changes?",
    answer:
      "We set up Meta Pixel together with the Conversions API (server-side tracking) and event deduplication. This helps Meta receive more accurate purchase and lead data, so optimization improves and your reports reflect real revenue.",
  },
  {
    id: 6,
    question: "What budget do I need to start?",
    answer:
      "It depends on your product, margins, and goals. We will review your numbers and recommend a realistic starting budget that gives campaigns enough data to learn without overspending. We never push you to spend more than makes sense.",
  },
  {
    id: 7,
    question: "What are your pricing and contract terms?",
    answer:
      "Pricing depends on your ad spend and the scope of work, with options such as a monthly retainer or a performance-based model. We keep contracts flexible with clear terms and no hidden fees. After reviewing your account, we send a simple, transparent proposal.",
  },
  {
    id: 8,
    question: "How do I get started?",
    answer:
      "Book a free strategy call or request a free audit. Our team will review your ad account, creatives, and tracking, then share clear findings and next steps. There is no obligation to continue after the audit.",
  },
];

function MetaAdsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* 1. Hero — matches Our Project / Services page design */}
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
            <span className="text-slate-900 font-semibold">Meta Ads Management</span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <MetaIcon className="w-5 h-4" />
              <span>Meta Ads Management</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Meta Ads Management for ECommerce & Lead Gen Brands Ready to Scale With{" "}
              <span className="text-blue-600 font-extrabold">High ROAS</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Turn Facebook & Instagram into a predictable revenue channel. Our data-driven
              campaigns combine accurate server-side tracking with high-converting creatives to
              lower your CPA and scale profitably.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. The Real Problem Is — 4 problem cards */}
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
                Are You Burning Cash on Meta Ads
                <span className="block">
                  Without Knowing <span className="text-[#fe7304]">Where It Goes?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Without accurate tracking and structured testing, every ad dollar becomes a guess
              instead of an investment.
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
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group relative flex gap-4 sm:gap-5 rounded-[20px] border p-5 sm:p-6 overflow-hidden transition-colors duration-300 ${
                    isDark
                      ? "border-[#0d1a2b] bg-[#0d1a2b]"
                      : "border-slate-200 bg-[#f8fafc] hover:border-[#0d1a2b] hover:bg-[#0d1a2b]"
                  }`}
                >
                  {/* Big watermark number — centered, 50px bigger on every screen */}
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
                  We deploy rapid creative testing matrices, 100% server-side Conversions API
                  tracking, dynamic budget optimization, and bespoke landing pages engineered
                  specifically for high paid-social conversion rates.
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
                    Fix My Meta Ad Campaigns
                  </ExpandButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. What We Deliver — 6 deliverable cards */}
      <section className="py-[50px] sm:py-[60px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>What We Deliver</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                Result-Driven <span className="text-[#fe7304]">Meta Ads Management Service</span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              From tracking to creative to scale, every part of your Facebook and Instagram
              advertising is managed for profitable growth.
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

      {/* Our Projects — Meta Ads portfolio (home page design) */}
      <ServiceProjectsSection
        categories={["facebook-ads", "instagram-ads"]}
        idPrefix="meta-ads-proj"
      />

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="Our Process"
        bg="bg-white"
        align="split"
        description="A structured, data-led approach that fixes the foundation first, then grows your spend with confidence."
        title={
          <>
            How We Take Your Meta Ads from
            <span className="block text-[#fe7304]">Audit to Profitable Scale</span>
          </>
        }
        steps={PROCESS_STEPS}
      />

      {/* 5. FAQ — 8 questions */}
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
                <span className="text-[#fe7304]">Meta Ads Management</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Everything you need to know before partnering with us — from tracking and creatives
                to budgets, contracts, and onboarding.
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
            Ready to Turn Meta Ads Into Your{" "}
            <span className="text-[#fe7304]">Most Profitable Channel?</span>
          </>
        }
        description="Book a free strategy call or request a free audit. We'll review your ad account, creatives, and tracking — then share clear findings and next steps. No obligation to continue."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Explore All Services"
        secondaryButtonTo="/services"
      />
    </Layout>
  );
}
