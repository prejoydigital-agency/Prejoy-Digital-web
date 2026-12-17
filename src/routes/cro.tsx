import React, { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { ProcessSection } from "@/components/ui/ProcessSection";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { ServiceProjectsSection } from "@/components/ui/ServiceProjectsSection";
import { servicePageHead } from "@/lib/structured-data";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  Plus,
  Minus,
  TrendingDown,
  Gauge,
  MessageSquareOff,
  Dices,
  FileX,
  Smartphone,
  PenTool,
  LayoutTemplate,
  Zap,
  FlaskConical,
  MousePointerClick,
  Activity,
  Link2,
  LineChart,
  Filter,
} from "lucide-react";

export const Route = createFileRoute("/cro")({
  head: () =>
    servicePageHead({
      title: "Landing Page Design & CRO | PreJoy Digital Agency",
      description:
        "Conversion-focused landing page design, development, and CRO — fast, message-matched pages plus A/B testing that turn more of your clicks into customers.",
      ogDescription:
        "High-converting landing pages and conversion rate optimization that lift your conversion rate without raising your ad spend.",
      path: "/cro",
      serviceName: "Landing Page Design & CRO",
      serviceType: "Conversion rate optimization",
      serviceDescription:
        "Conversion-focused landing page design, development and A/B testing that lift conversion rate without extra ad spend.",
      breadcrumbName: "Landing Page & CRO",
      faqs: FAQS,
    }),
  component: CroPage,
});

const TRUST_BADGES = ["Conversion-First Design", "Sub-Second Load Speed", "Continuous A/B Testing"];

const PROBLEMS = [
  {
    num: "1",
    icon: TrendingDown,
    title: "High Traffic, Low Conversions",
    desc: "Your ads bring plenty of visitors, but the page gives them no clear reason to act — so budget is spent on traffic that never becomes revenue.",
  },
  {
    num: "2",
    icon: Gauge,
    title: "Slow Loading Pages",
    desc: "Every extra second of load time costs conversions. Visitors on mobile abandon slow pages before they even see your offer.",
  },
  {
    num: "3",
    icon: MessageSquareOff,
    title: "Weak Messaging & Unclear Offers",
    desc: "Vague headlines and buried value propositions leave visitors unsure what you do, who it's for, and why they should choose you.",
  },
  {
    num: "4",
    icon: Dices,
    title: "No Testing, Just Guessing",
    desc: "Without structured A/B testing, changes are based on opinions instead of data — so the same conversion problems repeat every month.",
  },
  {
    num: "5",
    icon: FileX,
    title: "Forms That Scare People Off",
    desc: "Long, complicated forms and weak calls to action create friction at the exact moment a visitor is ready to convert.",
  },
  {
    num: "6",
    icon: Smartphone,
    title: "Broken Mobile Experience",
    desc: "Most of your paid traffic is mobile. Pages that are hard to read, tap, or navigate on a phone silently discard the majority of your clicks.",
  },
];

const FIX_POINTS = [
  "Message-matched pages built around one clear conversion goal",
  "Sub-second, mobile-first builds that keep visitors on the page",
  "Structured A/B testing that compounds your conversion rate over time",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "Landing Page Strategy & Wireframing",
    desc: "We map the visitor journey, define the single conversion goal, and wireframe every section so the page argues your offer in the right order.",
    tag: "Strategy Before Design",
  },
  {
    num: "2",
    title: "Conversion-Focused Page Design",
    desc: "Modern, on-brand layouts with clear visual hierarchy, persuasive copy structure, and calls to action placed exactly where decisions happen.",
    tag: "Designed to Convert",
  },
  {
    num: "3",
    title: "High-Speed Page Development",
    desc: "Sub-second, mobile-first builds with clean code, optimized media, and tracking wired in from day one — no plugin bloat.",
    tag: "Built for Speed",
  },
  {
    num: "4",
    title: "A/B Testing & Experimentation",
    desc: "Structured experiments on headlines, offers, layouts, and CTAs — statistically validated wins that lift your conversion rate month over month.",
    tag: "Data-Backed Wins",
  },
  {
    num: "5",
    title: "Form & CTA Optimization",
    desc: "Shorter, smarter forms with friction removed at every field, plus CTA copy and placement tested against real visitor behavior.",
    tag: "Less Friction, More Leads",
  },
  {
    num: "6",
    title: "Heatmaps & Behavior Analytics",
    desc: "Scroll maps, click tracking, and session insights that show exactly where visitors hesitate, drop off, and convert.",
    tag: "See What Visitors Do",
  },
  {
    num: "7",
    title: "Ad-to-Page Message Match",
    desc: "Landing pages aligned with your ad copy, keywords, and creative — so visitors land on exactly what the ad promised.",
    tag: "Higher Ad Quality Scores",
  },
  {
    num: "8",
    title: "Ongoing CRO Reporting",
    desc: "Clear monthly reporting on conversion rate, test results, and revenue impact, so you always know what changed and what it earned.",
    tag: "Transparent Results",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "Research & Funnel Audit",
    desc: "We analyze your traffic, current pages, heatmaps, and competitor funnels to find exactly where visitors drop off and why.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "Strategy & Wireframe",
    desc: "We define the conversion goal, map the messaging hierarchy, and wireframe a page engineered around your buyer's decision process.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 4",
    title: "Design, Build & Launch",
    desc: "We design and develop your page, wire in tracking and forms, test across devices, and launch it live to your traffic.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Test, Learn & Optimize",
    desc: "We run structured A/B tests, analyze results, and keep improving conversion rate and revenue from the same ad spend.",
  },
];

const FAQS = [
  {
    id: 1,
    question: "What is CRO and why does it matter?",
    answer:
      "CRO (Conversion Rate Optimization) is the practice of increasing the percentage of visitors who take action — buy, book, or inquire. It matters because a higher conversion rate means more revenue from the exact same ad budget, lowering your cost per acquisition.",
  },
  {
    id: 2,
    question: "Do you build the landing pages or just optimize existing ones?",
    answer:
      "Both. We can design and build new conversion-focused landing pages from scratch, or audit and rebuild underperforming pages you already run.",
  },
  {
    id: 3,
    question: "Which platforms do you build landing pages on?",
    answer:
      "We build on the stack that fits your goals — custom fast builds, WordPress, or your existing funnel platform. Every page is mobile-first, tracking-ready, and easy to update.",
  },
  {
    id: 4,
    question: "How fast will my landing pages load?",
    answer:
      "We target sub-second loads on mobile with optimized images, lean code, and no plugin bloat — because every extra second measurably costs conversions.",
  },
  {
    id: 5,
    question: "How does A/B testing work with you?",
    answer:
      "We prioritize test ideas by expected impact, run structured experiments with proper traffic splits, and only declare winners on statistically meaningful data. Winning variants become the new baseline we keep building on.",
  },
  {
    id: 6,
    question: "Can you match the landing page to my ads?",
    answer:
      "Yes — message match is central to our process. The headline, offer, and visuals on the page mirror your ad creative, which lifts both conversions and ad quality scores.",
  },
  {
    id: 7,
    question: "Do you connect the pages to my CRM and tracking?",
    answer:
      "Yes. Forms, leads, and conversions are wired into your GA4, ad platforms, and CRM so every submission is tracked and attributed correctly.",
  },
  {
    id: 8,
    question: "How do I get started?",
    answer:
      "Book a free strategy call or request a free page audit. We'll review your funnel, share clear findings, and recommend the highest-impact starting point. There is no obligation to continue after the audit.",
  },
];

function CroPage() {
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
            <span className="text-slate-900 font-semibold">Landing Page Creation &amp; CRO</span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <Filter className="w-5 h-5 text-teal-600" />
              <span>Landing Page Creation &amp; Conversion Rate Optimization</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Landing Pages &amp; CRO That{" "}
              <span className="text-blue-600 font-extrabold">Turn More Clicks Into Customers</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Fast, conversion-focused landing pages and structured A/B testing that lift your
              conversion rate without raising your ad spend — every page engineered around one clear
              goal: turning visitors into customers.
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
                Get a Free Page Audit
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

      {/* 2. The Real Problem — 6 problem cards */}
      <section className="py-[50px] sm:py-[60px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>The Real Problem</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                <span className="block">Is Your Landing Page</span>
                <span className="block">
                  <span className="text-[#fe7304]">Leaking Revenue?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              You pay for every click — but a slow, confusing, or untested page sends most of those
              visitors away before they ever convert.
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
                  We rebuild your pages around a single conversion goal — strategy first, then
                  design, then speed, then testing — so the same ad budget starts producing more
                  leads and sales every month.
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
                    Get My Free Page Audit
                  </ExpandButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. What We Deliver — 8 deliverable cards */}
      <section className="py-[50px] sm:py-[60px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>What We Deliver</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                Result-Driven <span className="text-[#fe7304]">Landing Page Design &amp; CRO</span>{" "}
                Services
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              From strategy and design to testing and reporting, we handle every layer of conversion
              optimization so your traffic works harder.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {DELIVERABLES.map((d) => {
              const Icon =
                d.num === "1"
                  ? PenTool
                  : d.num === "2"
                    ? LayoutTemplate
                    : d.num === "3"
                      ? Zap
                      : d.num === "4"
                        ? FlaskConical
                        : d.num === "5"
                          ? MousePointerClick
                          : d.num === "6"
                            ? Activity
                            : d.num === "7"
                              ? Link2
                              : LineChart;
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
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-teal-600">
                      <Icon className="w-5 h-5" />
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

      {/* Our Projects — only CRO-specific items (renders nothing when none exist) */}
      <ServiceProjectsSection categories={["landing-page"]} idPrefix="cro-proj" />

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="How We Work"
        bg="bg-white"
        align="split"
        description="We research what's broken, design what converts, build it fast, and keep improving it with data."
        title={
          <>
            Our Proven 4-Step Landing Page
            <span className="block text-[#fe7304]">&amp; CRO Process</span>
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
                <span className="text-[#fe7304]">Landing Pages &amp; CRO</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Everything you need to know before starting — from page builds and testing to
                timelines, tracking, and pricing.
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
            Ready to Turn More Clicks Into <span className="text-[#fe7304]">Customers?</span>
          </>
        }
        description="Get a free landing page audit and see exactly where your funnel is losing conversions — and the fastest fixes to recover them."
        buttonText="Get My Free Page Audit"
        buttonTo="/contact"
      />
    </Layout>
  );
}

export default CroPage;
