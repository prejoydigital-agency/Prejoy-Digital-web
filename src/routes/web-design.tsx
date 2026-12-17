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
  Paintbrush,
  Smartphone,
  Gauge,
  MousePointerClick,
  Search,
  Wrench,
  Code2,
} from "lucide-react";

export const Route = createFileRoute("/web-design")({
  head: () =>
    servicePageHead({
      title: "Website Design & Development | PreJoy Digital Agency",
      description:
        "Custom website design, development & redesign that turns visitors into customers — modern, responsive, fast websites with SEO structure and easy management built in.",
      ogDescription:
        "Result-driven website design, development & redesign services — modern aesthetics, smooth functionality, and business-focused user experiences.",
      path: "/web-design",
      serviceName: "Website Design & Development",
      serviceType: "Web design and development",
      serviceDescription:
        "Custom website design, development and redesign — responsive, fast, SEO-structured websites built to convert.",
      breadcrumbName: "Web Design & Development",
      faqs: FAQS,
    }),
  component: WebDesignPage,
});

const PROBLEMS = [
  {
    num: "1",
    icon: Paintbrush,
    title: "Outdated Website Design",
    desc: "An old-fashioned website design can make your business look unprofessional and reduce customer trust.",
  },
  {
    num: "2",
    icon: Smartphone,
    title: "Poor Mobile Experience",
    desc: "Websites that are not optimized for mobile devices create frustrating experiences for visitors and make it harder for them to contact your business.",
  },
  {
    num: "3",
    icon: Gauge,
    title: "Slow Loading Speed",
    desc: "Slow websites frustrate users, increase bounce rates, and can negatively affect your search visibility.",
  },
  {
    num: "4",
    icon: MousePointerClick,
    title: "Low Conversion Rates",
    desc: "Poor layouts, unclear messaging, weak calls to action, and complicated navigation prevent visitors from becoming customers.",
  },
  {
    num: "5",
    icon: Search,
    title: "Poor SEO Structure",
    desc: "Improper website structure, missing metadata, and technical SEO issues can make it harder for search engines to understand and index your website.",
  },
  {
    num: "6",
    icon: Wrench,
    title: "Difficult Website Management",
    desc: "Poorly developed websites can make it difficult to update content, manage pages, and maintain your online presence.",
  },
];

const FIX_POINTS = [
  "Modern, responsive designs that build trust from the first impression",
  "Fast, mobile-first builds with clear calls to action that convert",
  "SEO-friendly structure and easy content management from day one",
];

const DELIVERABLES = [
  {
    num: "1",
    title: "Custom Website Design",
    desc: "We create modern, visually appealing website designs tailored to your brand identity, business goals, and target audience. Every layout is carefully designed to deliver a professional first impression.",
    tag: "Unique Brand-Focused Design",
  },
  {
    num: "2",
    title: "Website Development",
    desc: "We develop functional, responsive, and scalable websites using suitable technologies and platforms. From business websites to custom web solutions, we turn design concepts into fully functional digital experiences.",
    tag: "Reliable & Scalable Development",
  },
  {
    num: "3",
    title: "Website Redesign & Modernization",
    desc: "Give your outdated website a complete transformation. We improve visual design, page structure, navigation, content presentation, and user experience while maintaining your brand identity.",
    tag: "Modern Website Experience",
  },
  {
    num: "4",
    title: "Responsive & Mobile-Friendly Design",
    desc: "We ensure your website works smoothly across desktops, laptops, tablets, and smartphones, providing a consistent experience on every screen size.",
    tag: "Seamless Multi-Device Experience",
  },
  {
    num: "5",
    title: "E-Commerce Website Development",
    desc: "We build user-friendly online stores with product pages, shopping cart functionality, secure payment integrations, and streamlined checkout experiences to support your online sales.",
    tag: "Built for Online Sales",
  },
  {
    num: "6",
    title: "WordPress Website Development",
    desc: "We create professional WordPress websites that are easy to manage, customize, and expand. From business websites to service-based platforms, we build solutions around your requirements.",
    tag: "Easy Website Management",
  },
  {
    num: "7",
    title: "Landing Page Design & Development",
    desc: "We design conversion-focused landing pages with compelling layouts, clear messaging, and strategic calls to action to support your marketing campaigns and lead generation goals.",
    tag: "More Conversion Opportunities",
  },
  {
    num: "8",
    title: "Website Speed & Performance Optimization",
    desc: "We improve website loading speed and performance through image optimization, code improvements, caching, and other relevant techniques to create a faster browsing experience.",
    tag: "Faster Website Performance",
  },
  {
    num: "9",
    title: "Website SEO & Technical Optimization",
    desc: "We implement essential on-page SEO and technical improvements, including metadata, heading structure, URL optimization, sitemap configuration, and search engine-friendly website architecture.",
    tag: "Search-Friendly Website Structure",
  },
  {
    num: "10",
    title: "Website Maintenance & Support",
    desc: "Keep your website secure, updated, and running smoothly with ongoing maintenance, software updates, backups, bug fixes, and technical support.",
    tag: "Reliable Website Maintenance",
  },
  {
    num: "11",
    title: "Website Migration & Integration",
    desc: "We help migrate websites between compatible hosting environments and integrate essential third-party tools, forms, analytics platforms, CRM systems, and other business applications.",
    tag: "Smooth Website Integration",
  },
  {
    num: "12",
    title: "Website Conversion Rate Optimization (CRO)",
    desc: "We analyze website layouts, user journeys, page structure, and calls to action to identify opportunities for improving engagement and increasing conversions.",
    tag: "Better User Experience & Conversions",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    tag: "Week 1",
    title: "Discovery & Website Audit",
    desc: "We understand your business, target audience, website requirements, and project goals. For redesign projects, we also review your existing website to identify design, performance, and usability issues.",
  },
  {
    step: "02",
    tag: "Weeks 1 to 2",
    title: "Strategy & Design",
    desc: "We create the website structure, plan the user journey, and develop modern design concepts that reflect your brand identity and business objectives.",
  },
  {
    step: "03",
    tag: "Weeks 2 to 4",
    title: "Development & Optimization",
    desc: "We transform approved designs into a functional website, implement essential features, optimize responsiveness, and test website performance across different devices and browsers.",
  },
  {
    step: "04",
    tag: "Final Stage",
    title: "Testing, Launch & Ongoing Support",
    desc: "We conduct final quality checks, fix identified issues, configure essential integrations, and launch your website. We also provide ongoing maintenance and support based on your requirements.",
  },
];

const FAQS = [
  {
    id: 1,
    question: "Do you build websites from scratch or redesign existing websites?",
    answer:
      "We offer both services. Whether you need a completely new website or want to modernize your existing one, we create solutions based on your business requirements.",
  },
  {
    id: 2,
    question: "What types of websites do you develop?",
    answer:
      "We develop business websites, corporate websites, service-based websites, e-commerce stores, landing pages, portfolio websites, and customized web solutions.",
  },
  {
    id: 3,
    question: "Will my website be mobile-friendly?",
    answer:
      "Yes. We build responsive websites that adapt to different screen sizes, including smartphones, tablets, laptops, and desktops.",
  },
  {
    id: 4,
    question: "Which platforms and technologies do you work with?",
    answer:
      "We work with suitable platforms and technologies based on project requirements, including WordPress, Shopify, and modern web development technologies.",
  },
  {
    id: 5,
    question: "Can you redesign my existing website without losing its content?",
    answer:
      "Yes. We can preserve important content, images, and website information while improving the design, structure, and user experience. We also plan redirects where necessary to help protect existing URLs and SEO value.",
  },
  {
    id: 6,
    question: "Will my website be SEO-friendly?",
    answer:
      "We implement essential SEO-friendly website structures, including responsive design, metadata, heading hierarchy, clean URLs, and technical SEO configurations. However, achieving search rankings also depends on content, competition, and ongoing SEO efforts.",
  },
  {
    id: 7,
    question: "Can you integrate contact forms, booking systems, and payment gateways?",
    answer:
      "Yes. Depending on your requirements and platform compatibility, we can integrate contact forms, appointment booking systems, payment gateways, CRM tools, and other third-party services.",
  },
  {
    id: 8,
    question: "How long does it take to complete a website?",
    answer:
      "The timeline depends on the website's size, features, and complexity. A standard business website may take a few weeks, while larger e-commerce or custom projects may require more time.",
  },
  {
    id: 9,
    question: "Do you provide website maintenance after launch?",
    answer:
      "Yes. We offer ongoing website maintenance, security updates, backups, performance monitoring, bug fixes, and technical support based on the agreed service scope.",
  },
  {
    id: 10,
    question: "How much does a website cost?",
    answer:
      "Website pricing depends on the project scope, design requirements, number of pages, functionality, and integrations. We provide a customized proposal after understanding your requirements.",
  },
  {
    id: 11,
    question: "How do I get started?",
    answer:
      "Book a free website consultation with our team. We will discuss your goals, review your requirements, and recommend the right website solution for your business.",
  },
];

function WebDesignPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      {/* 1. Hero — matches the Google Ads / Meta Ads / AI Automation page design */}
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
            <span className="text-slate-900 font-semibold">Website Design &amp; Development</span>
          </motion.nav>

          {/* Hero Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <Code2 className="w-5 h-5 text-indigo-600" />
              <span>Website Design &amp; Development</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Custom Website Design &amp; Development That{" "}
              <span className="text-blue-600 font-extrabold">Turns Visitors Into Customers</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2.5 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Build a powerful online presence with professional website design, development, and
              redesign solutions. We create modern, responsive, user-friendly websites that
              strengthen your brand, improve user experience, and help turn visitors into potential
              customers.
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
                Get a Free Website Audit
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
                <span className="block">Is Your Website Costing</span>
                <span className="block">
                  You <span className="text-[#fe7304]">Potential Customers?</span>
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              Your website is often the first impression customers have of your business. An
              outdated design, poor user experience, slow loading speed, or confusing navigation can
              drive potential customers away before they even explore your services.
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
                  A website should do more than just look good. It should build trust, communicate
                  your value, and turn visitors into customers. We rebuild your site around that
                  goal — modern design, fast performance, and a structure engineered to convert.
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
                    Get My Free Website Audit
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
                Result-Driven{" "}
                <span className="text-[#fe7304]">Website Design, Development &amp; Redesign</span>{" "}
                Services
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              From custom design to performance optimization, we build websites that combine modern
              aesthetics, smooth functionality, and business-focused user experiences.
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

      {/* Our Projects — Website portfolio (home page design) */}
      <ServiceProjectsSection categories={["website"]} idPrefix="web-design-proj" />

      {/* 4. Our Process — 4 steps (reusable animated ProcessSection, split header) */}
      <ProcessSection
        badge="How We Work"
        bg="bg-white"
        align="split"
        description="From initial planning to final launch, we follow a structured process to build websites that align with your business objectives."
        title={
          <>
            Our Proven 4-Step Website Design &amp;
            <span className="block text-[#fe7304]">Development Process</span>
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
                <span className="text-[#fe7304]">Website Design &amp; Development</span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md">
                Everything you need to know before starting your project — from platforms and
                redesigns to timelines, SEO, pricing, and ongoing support.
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
            Ready to Build a Website That{" "}
            <span className="text-[#fe7304]">Grows Your Business?</span>
          </>
        }
        description="Your website should work as hard as you do. Whether you need a brand-new website or a complete redesign, we help you create a professional digital presence that attracts visitors, builds trust, and supports business growth."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Get a Free Website Audit"
        secondaryButtonTo="/contact"
      />
    </Layout>
  );
}

export default WebDesignPage;
