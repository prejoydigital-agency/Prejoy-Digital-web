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
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  Check,
  Plus,
  Minus,
  Repeat,
  Timer,
  UserX,
  Unplug,
  TrendingDown,
  Activity,
  Bot,
} from "lucide-react";

export const Route = createFileRoute("/ai-automation")({
  head: () => ({
    meta: [
      { title: "AI Automation Services | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "AI automation services that help businesses work smarter, save time & scale faster — AI agents, voice automation, n8n workflows, CRM & support automation.",
      },
      { property: "og:title", content: "AI Automation Services | PreJoy Digital Agency" },
      {
        property: "og:description",
        content:
          "Intelligent AI automation systems that connect your tools, streamline workflows, and reduce repetitive tasks across your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/ai-automation")],
    scripts: [
      jsonLdScript(
        serviceSchema({
          name: "AI Automation Services",
          serviceType: "Business process automation",
          description:
            "AI agents, voice automation, n8n workflows, CRM and customer support automation that remove repetitive manual work.",
          path: "/ai-automation",
        }),
      ),
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "AI Automation", path: "/ai-automation" },
        ]),
      ),
      jsonLdScript(faqPageSchema(FAQS)),
    ],
  }),
  component: AIAutomationPage,
});

const PROBLEMS = [
  {
    num: "1",
    icon: Repeat,
    title: "Repetitive Manual Tasks",
    desc: "Your team spends valuable hours on data entry, follow-ups, email management, and routine operations that could be automated.",
  },
  {
    num: "2",
    icon: Timer,
    title: "Slow Customer Response",
    desc: "Delayed replies to customer inquiries can lead to missed opportunities, poor customer experiences, and lost sales.",
  },
  {
    num: "3",
    icon: UserX,
    title: "Missed Leads & Follow-Ups",
    desc: "Without an automated lead management system, potential customers can slip through the cracks due to delayed responses or forgotten follow-ups.",
  },
  {
    num: "4",
    icon: Unplug,
    title: "Disconnected Business Tools",
    desc: "Managing multiple platforms separately creates unnecessary work, data duplication, and operational inefficiencies.",
  },
  {
    num: "5",
    icon: TrendingDown,
    title: "Limited Business Scalability",
    desc: "As your business grows, manual processes become harder to manage, increasing operational costs and putting pressure on your team.",
  },
  {
    num: "6",
    icon: Activity,
    title: "Lack of Real-Time Insights",
    desc: "Manually collecting and analyzing business data makes it difficult to track performance and make timely decisions.",
  },
];

const FIX_POINTS = [
  "AI agents and n8n workflows that remove repetitive manual work",
  "Instant lead response and automated follow-ups so no opportunity slips",
  "Connected tools and real-time reporting in one streamlined system",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "AI Agent Development",
    desc: "We build intelligent AI agents that understand instructions, process information, interact with connected tools, and perform multi-step business tasks with minimal human intervention.",
    tag: "Intelligent Task Execution",
  },
  {
    num: "2",
    title: "AI Voice Agent Automation",
    desc: "Automate inbound and outbound phone interactions with AI voice agents that can answer calls, handle common inquiries, qualify leads, schedule appointments, and support customer communication.",
    tag: "Automated Voice Communication",
  },
  {
    num: "3",
    title: "n8n Workflow Automation",
    desc: "Connect your business applications and automate repetitive workflows using n8n. From simple task automation to complex multi-step processes, we build workflows that help your business operate efficiently.",
    tag: "Seamless Workflow Automation",
  },
  {
    num: "4",
    title: "CRM & Sales Automation",
    desc: "Automate lead assignments, customer updates, sales pipeline management, follow-up reminders, and repetitive CRM activities to help your sales team focus on closing deals.",
    tag: "Streamlined Sales Operations",
  },
  {
    num: "5",
    title: "Customer Support Automation",
    desc: "Reduce repetitive support tasks with AI-powered systems that categorize inquiries, provide instant responses, retrieve relevant information, and route complex issues to the appropriate team.",
    tag: "Faster Customer Support",
  },
  {
    num: "6",
    title: "Social Media Automation",
    desc: "Automate content planning, AI-assisted caption generation, content scheduling, and social media workflow management to maintain a consistent online presence.",
    tag: "Consistent Content Management",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "Business Analysis & Workflow Audit",
    desc: "We analyze your existing business processes, identify repetitive tasks, understand operational challenges, and discover opportunities where AI automation can create the most value.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "Automation Strategy & System Design",
    desc: "We develop a customized automation strategy, select the right AI models and tools, map workflow logic, and design a system that aligns with your business requirements.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 4",
    title: "Development, Integration & Testing",
    desc: "We build your automation workflows, integrate the required applications, configure AI agents, and test each process to ensure everything works as expected.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Deployment, Monitoring & Optimization",
    desc: "We deploy your automation systems, monitor workflow performance, resolve issues, and make improvements as your business requirements evolve.",
  },
];

const FAQS = [
  {
    id: 1,
    question: "What is AI Automation, and how can it help my business?",
    answer:
      "AI Automation uses artificial intelligence and automated workflows to handle repetitive business tasks, process information, manage communication, and improve operational efficiency. It helps reduce manual work and allows your team to focus on more important activities.",
  },
  {
    id: 2,
    question: "Do I need technical knowledge to use AI automation?",
    answer:
      "No. We design user-friendly automation systems that work in the background. We also provide guidance so you understand how your automated workflows operate.",
  },
  {
    id: 3,
    question: "Can you automate my existing business processes?",
    answer:
      "Yes. We can analyze your current processes and identify opportunities to automate tasks such as lead management, customer communication, email handling, data processing, and CRM updates.",
  },
  {
    id: 4,
    question: "Which tools and platforms do you work with?",
    answer:
      "Depending on your requirements, we can work with n8n, AI models, APIs, CRMs, Google Workspace, communication platforms, and other third-party applications.",
  },
  {
    id: 5,
    question: "Can AI automation integrate with my existing website and CRM?",
    answer:
      "Yes. We can connect compatible websites, CRMs, databases, and business applications through APIs and available integrations.",
  },
  {
    id: 6,
    question: "How long does it take to build an AI automation system?",
    answer:
      "The timeline depends on the complexity of the workflow, integrations, and business requirements. Simple automations may take a few days, while more advanced AI systems may require several weeks.",
  },
  {
    id: 7,
    question: "Is AI automation suitable for small businesses?",
    answer:
      "Absolutely. Small businesses can benefit from automating customer inquiries, lead management, appointment scheduling, email communication, and repetitive administrative tasks.",
  },
  {
    id: 8,
    question: "Can I request a customized AI automation solution?",
    answer:
      "Yes. Every business has different requirements. We develop customized automation solutions based on your specific workflows, goals, and operational challenges.",
  },
  {
    id: 9,
    question: "Do you provide ongoing support and maintenance?",
    answer:
      "Yes. We can provide ongoing monitoring, troubleshooting, workflow improvements, and maintenance based on the agreed service scope.",
  },
  {
    id: 10,
    question: "How do I get started?",
    answer:
      "Book a free strategy call with our team. We will discuss your business processes, identify automation opportunities, and recommend a suitable solution for your requirements.",
  },
];

function AIAutomationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* 1. Hero — matches the Google Ads / Meta Ads page design */}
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
            <span className="text-slate-900 font-semibold">AI Automation Services</span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <Bot className="w-5 h-5 text-violet-600" />
              <span>AI Automation Services</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              AI Automation Services That Help Businesses{" "}
              <span className="text-blue-600 font-extrabold">
                Work Smarter, Save Time &amp; Scale Faster
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Transform the way your business operates with intelligent AI automation. From
              AI-powered agents and workflow automation to customer support and lead management, we
              build smart systems that reduce manual work, improve efficiency, and help your
              business grow.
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
              <ExpandButton to="/services" variant="secondary" size="lg">
                Explore Our Automation Solutions
              </ExpandButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. The Real Problem — 6 problem cards */}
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
                <span className="block">Is Manual Work Slowing</span>
                <span className="block">
                  Down Your <span className="text-[#fe7304]">Business Growth?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Your team spends hours on repetitive tasks, managing customer inquiries, processing
              leads, and switching between different tools. Without intelligent automation, valuable
              time and business opportunities are lost every day.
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
                  We map your daily operations, then build AI agents and automated workflows that
                  handle the repetitive work — connecting your tools so data flows, leads get
                  instant responses, and your team focuses on growth.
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
                    Automate My Business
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
                Intelligent <span className="text-[#fe7304]">AI Automation Solutions</span> for
                Modern Businesses
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              We design and implement intelligent automation systems that connect your tools,
              streamline workflows, and reduce repetitive tasks across your business.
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

      {/* Our Projects — Automation portfolio (home page design) */}
      <ServiceProjectsSection categories={["automation"]} idPrefix="automation-proj" />

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="How We Work"
        bg="bg-white"
        align="split"
        description="From identifying repetitive tasks to deploying intelligent automation, we follow a structured approach to build reliable and scalable business systems."
        title={
          <>
            Our Proven 4-Step AI Automation
            <span className="block text-[#fe7304]">Implementation Process</span>
          </>
        }
        steps={PROCESS_STEPS}
      />

      {/* 5. FAQ — 10 questions */}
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
                <span className="text-[#fe7304]">AI Automation Services</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Everything you need to know before automating — from tools and integrations to
                timelines, customization, and ongoing support.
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
            Ready to <span className="text-[#fe7304]">Automate Your Business?</span>
          </>
        }
        description="Stop spending valuable time on repetitive tasks. Let intelligent automation streamline your operations, improve productivity, and create more opportunities for business growth."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Explore All Services"
        secondaryButtonTo="/services"
      />
    </Layout>
  );
}

export default AIAutomationPage;
