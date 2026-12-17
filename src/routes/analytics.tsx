import React, { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { ProcessSection } from "@/components/ui/ProcessSection";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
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
  CopyX,
  ShieldAlert,
  FileQuestion,
  Shuffle,
  BarChart3,
  Tags,
  Server,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";
import { MetaIcon } from "@/components/ui/CoreServicesSection";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Web Analytics & Conversion Tracking | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "GA4, Google Tag Manager, and server-side tracking setup so every sale and lead is recorded — accurate, privacy-ready conversion tracking you can actually trust.",
      },
      {
        property: "og:title",
        content: "Web Analytics & Conversion Tracking | PreJoy Digital Agency",
      },
      {
        property: "og:description",
        content:
          "Stop making decisions on incomplete data. We set up GA4, GTM, and server-side tracking so your ad platforms optimize on real results.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/analytics")],
    scripts: [
      jsonLdScript(
        serviceSchema({
          name: "Web Analytics & Conversion Tracking",
          serviceType: "Analytics and conversion tracking",
          description:
            "GA4, Google Tag Manager, server-side tracking, Meta Pixel & Conversions API, consent mode and custom dashboards.",
          path: "/analytics",
        }),
      ),
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Analytics & Tracking", path: "/analytics" },
        ]),
      ),
      jsonLdScript(faqPageSchema(FAQS)),
    ],
  }),
  component: AnalyticsPage,
});

const TRUST_BADGES = [
  "Full GA4 & GTM Setup",
  "Server-Side Tracking & CAPI",
  "Privacy & Consent Mode Ready",
];

const PROBLEMS = [
  {
    num: "1",
    icon: CopyX,
    title: "Missing & Duplicate Conversions",
    desc: "Misfiring tags and duplicate events inflate some numbers and hide others, so your reports never match real orders or leads.",
  },
  {
    num: "2",
    icon: ShieldAlert,
    title: "Ad Blockers & Browser Limits",
    desc: "Browser-only tracking loses data to ad blockers, Safari restrictions, and cookie limits, which weakens your ad platform optimization.",
  },
  {
    num: "3",
    icon: FileQuestion,
    title: "Reports Nobody Can Read",
    desc: "Default dashboards are cluttered and confusing. Teams spend hours digging for answers instead of acting on clear insights.",
  },
  {
    num: "4",
    icon: Shuffle,
    title: "Unclear Attribution",
    desc: "Without proper setup, you can't tell which channel, campaign, or ad actually drives revenue, so budget goes to the wrong places.",
  },
];

const FIX_POINTS = [
  "GA4, GTM, and server-side tracking configured on a tested structure",
  "Every conversion validated against your real orders and leads",
  "Clear dashboards that show revenue, CPA, and ROAS in one place",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "GA4 Setup & Configuration",
    desc: "Clean GA4 properties with the right events, conversions, filters, and audiences, built around your business goals instead of default settings.",
    tag: "Clean, Reliable Data",
  },
  {
    num: "2",
    title: "Google Tag Manager Implementation",
    desc: "Organized GTM containers with tested tags, triggers, and variables, so tracking is easy to manage and update without developer delays.",
    tag: "Faster, Safer Updates",
  },
  {
    num: "3",
    title: "Server-Side Tracking",
    desc: "Server-side GTM setup that recovers conversions lost to ad blockers and browser limits, while giving you better control over your data.",
    tag: "More Conversions Captured",
  },
  {
    num: "4",
    title: "Meta Pixel & Conversions API",
    desc: "Pixel and CAPI setup with event deduplication and match quality improvements, so Meta receives accurate purchase and lead data.",
    tag: "Better Ad Optimization",
  },
  {
    num: "5",
    title: "Consent Mode & Privacy Compliance",
    desc: "Cookie consent and Google Consent Mode setup that respects user privacy rules while keeping your measurement as complete as possible.",
    tag: "Privacy-Ready Tracking",
  },
  {
    num: "6",
    title: "Custom Dashboards & Reporting",
    desc: "Clear Looker Studio dashboards that combine ad, website, and sales data, so you see revenue, CPA, and ROAS in one place.",
    tag: "One Source of Truth",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "Tracking Audit & Measurement Plan",
    desc: "We review your current GA4, tags, pixels, and conversions to find gaps and errors, then create a clear plan of the events and goals that matter to your business.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "Implementation & Server-Side Setup",
    desc: "We build and configure GA4, Tag Manager, server-side tracking, and ad platform connections, following a tested structure.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 3",
    title: "Testing & Data Validation",
    desc: "We test every event, compare reported numbers with your actual orders and leads, and fix any mismatch before going live.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Dashboards & Ongoing Monitoring",
    desc: "We deliver clear dashboards, monitor tags for breakages, and update your setup as your site and campaigns change.",
  },
];

const FAQS = [
  {
    id: 1,
    question: "Why is my GA4 data different from my actual sales?",
    answer:
      "This usually happens because of missing tags, duplicate events, ad blockers, or incorrect conversion settings. We audit your setup, fix the errors, and add server-side tracking so reported numbers move much closer to your real results.",
  },
  {
    id: 2,
    question: "What is server-side tracking and do I need it?",
    answer:
      "Server-side tracking sends data from your own server instead of only the visitor's browser. It helps recover conversions lost to ad blockers and browser limits, and improves data quality for platforms like Google and Meta. Most businesses running paid ads benefit from it.",
  },
  {
    id: 3,
    question: "Can you work with my website platform?",
    answer:
      "Yes. We work with Shopify, WooCommerce, WordPress, custom websites, and most other platforms. We will check your setup during the audit and confirm the best approach.",
  },
  {
    id: 4,
    question: "Will this work with my Meta and Google Ads campaigns?",
    answer:
      "Yes. We connect your tracking to both platforms so conversions are sent accurately, which helps smart bidding and campaign optimization work properly.",
  },
  {
    id: 5,
    question: "Do you handle cookie consent and privacy rules?",
    answer:
      "Yes. We set up cookie consent and Google Consent Mode so your tracking follows privacy requirements while keeping as much measurement as possible. For legal advice on regulations in your region, please speak with a qualified legal professional.",
  },
  {
    id: 6,
    question: "How long does the setup take?",
    answer:
      "Most projects take a few weeks, depending on website size and complexity. We confirm the timeline after the audit.",
  },
  {
    id: 7,
    question: "Can I buy tracking setup only, without ad management?",
    answer:
      "Absolutely. You can hire us for tracking and analytics alone, or combine it with Meta Ads or Google Ads management.",
  },
  {
    id: 8,
    question: "How do I get started?",
    answer:
      "Book a free strategy call or request a free tracking audit. We will review your current setup, share clear findings, and recommend next steps. There is no obligation to continue after the audit.",
  },
];

function AnalyticsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* 1. Hero — matches the other service page design */}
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
            <span className="text-slate-900 font-semibold">
              Web Analytics &amp; Conversion Tracking
            </span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <BarChart3 className="w-5 h-5 text-cyan-600" />
              <span>Certified Analytics Setup • Accurate, Privacy-Ready Tracking</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Get Accurate Web Analytics &amp; Conversion Tracking{" "}
              <span className="text-blue-600 font-extrabold">You Can Actually Trust</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Stop making decisions on incomplete data. We set up GA4, Google Tag Manager, and
              server-side tracking so every sale and lead is recorded, and your ad platforms
              optimize on real results.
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
                Get a Free Tracking Audit
              </ExpandButton>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2"
            >
              {TRUST_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/85 px-3 py-1 text-[11px] sm:text-xs font-heading font-semibold text-slate-700 shadow-2xs"
                >
                  <Check className="w-3.5 h-3.5 text-[#fe7304] stroke-[2.5]" />
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. The Real Problem — 4 problem cards */}
      <section className="py-[50px] sm:py-[60px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>Where Your Data Goes Wrong</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                <span className="block">Are You Making Business Decisions</span>
                <span className="block">
                  on Data You <span className="text-[#fe7304]">Can't Trust?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Most websites lose a large share of conversions to broken tags, browser limits, and
              messy setups, leaving you and your ad platforms guessing.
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
                  We rebuild your measurement foundation from the ground up — clean GA4 properties,
                  organized tag management, and server-side tracking — so every number you see maps
                  to a real order or lead.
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
                    Get My Free Tracking Audit
                  </ExpandButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. What We Do — 6 deliverable cards */}
      <section className="py-[50px] sm:py-[60px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>What We Do</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                Complete <span className="text-[#fe7304]">Analytics &amp; Conversion Tracking</span>{" "}
                Services
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Everything needed to measure, understand, and act on your website performance, handled
              by one team.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {DELIVERABLES.map((d) => {
              const Icon =
                d.num === "1"
                  ? BarChart3
                  : d.num === "2"
                    ? Tags
                    : d.num === "3"
                      ? Server
                      : d.num === "5"
                        ? ShieldCheck
                        : LayoutDashboard;
              return (
                <div
                  key={d.num}
                  className="flex flex-col h-full bg-white rounded-[20px] p-2.5 border border-slate-300 shadow-2xs"
                >
                  {/* Number + icon header */}
                  <div className="flex items-center justify-between px-2 pt-2 pb-1">
                    <span className="font-heading font-extrabold text-[26px] sm:text-[30px] leading-none text-[#fe7304] tabular-nums select-none">
                      {d.num}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-cyan-600">
                      {d.num === "4" ? (
                        <MetaIcon className="w-6 h-5" />
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="How We Work"
        bg="bg-white"
        align="split"
        description="We audit what you have, plan what you need, build it correctly, and keep it healthy as your business grows."
        title={
          <>
            Our 4-Step Process to Accurate,
            <span className="block text-[#fe7304]">Reliable Tracking</span>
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
                Web Analytics &amp; Conversion Tracking:{" "}
                <span className="text-[#fe7304]">Your Questions Answered</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Clear answers about our setup, timelines, and how better data helps you grow.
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
            Ready to <span className="text-[#fe7304]">Trust Your Data Again?</span>
          </>
        }
        description="Get a free tracking audit and see exactly what your current setup is missing."
        buttonText="Get a Free Tracking Audit"
        buttonTo="/contact"
      />
    </Layout>
  );
}

export default AnalyticsPage;
