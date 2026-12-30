
import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, canonicalLink, jsonLdScript } from "@/lib/structured-data";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { ProcessSection, type ProcessStep } from "@/components/ui/ProcessSection";
import { TeamSection } from "@/components/ui/TeamSection";
import { TestimonialsSection } from "@/components/ui/TestimonialsSection";
import { GoogleIcon, MetaIcon } from "@/components/ui/CoreServicesSection";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { AnimatedStatsGrid } from "@/components/ui/AnimatedStatsGrid";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Check,
  Target,
  Compass,
  BarChart3,
  Users,
  Briefcase,
  Trophy,
  Award,
} from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "PreJoy Digital is a performance marketing agency delivering measurable growth. Meet our team of 5 specialists covering Google Ads, Meta Ads, SEO, Analytics, CRO, Automation and web development.",
      },
      { property: "og:title", content: "About Us | PreJoy Digital Agency" },
      {
        property: "og:description",
        content:
          "A performance marketing agency dedicated to delivering measurable business growth for 300+ brands worldwide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/about")],
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]),
      ),
    ],
  }),
  component: AboutPage,
});

const STATS = [
  { value: "5", label: "Named Specialists, Shown Below", icon: Users, tone: "dark" as const },
  { value: "500+", label: "Client Projects Completed", icon: Briefcase, tone: "light" as const },
  {
    value: "90%",
    label: "Five-Star Client Reviews",
    icon: Trophy,
    tone: "orange" as const,
    link: { href: "#reviews", label: "See our reviews ↓" },
  },
  {
    value: "Weekly",
    label: "Optimization & Live Reporting",
    icon: Award,
    tone: "dark" as const,
  },
];

const MISSION_VISION = [
  {
    icon: Target,
    title: "Our Mission",
    copy: "To help businesses grow with marketing that is clear, accountable and built on data. We combine strategy, creativity and technology to turn traffic into leads, sales and long-term revenue, and we keep every campaign transparent so our clients always know what their investment is delivering.",
  },
  {
    icon: Compass,
    title: "Our Vision",
    copy: "To be the most trusted performance marketing partner for growing brands around the world, known for honest work, measurable results and long-term client success.",
  },
];

const ABOUT_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    tag: "Audit",
    title: "Audit First",
    desc: "We review your accounts, tracking and website to find the biggest opportunities.",
  },
  {
    step: "02",
    tag: "Plan",
    title: "Clear Roadmap",
    desc: "You get a simple plan with goals, timelines and the numbers we will track.",
  },
  {
    step: "03",
    tag: "Optimize",
    title: "Launch and Optimize",
    desc: "We run, test and improve your campaigns every week, so you see continuous improvement.",
  },
  {
    step: "04",
    tag: "Report",
    title: "Live Reporting",
    desc: "Live reporting gives you full visibility into your results, and we scale the campaigns and channels that perform best.",
  },
];

const HOW_WE_WORK_STEPS = [
  {
    num: "01",
    timing: "Free, 30 min",
    title: "Free Strategy Consultation",
    desc: "We learn about your business, goals and budget, then give you honest, practical advice with no pressure to sign up.",
  },
  {
    num: "02",
    timing: "Week 1",
    title: "Audit, Research and Opportunity Analysis",
    desc: "We review your ad accounts, website, tracking and competitors to identify wasted spend and the fastest opportunities for growth.",
  },
  {
    num: "03",
    timing: "Weeks 1-2",
    title: "Strategy and Tracking Implementation",
    desc: "We agree on a clear channel plan with you, then set up and test GA4, Tag Manager and conversion tracking before anything goes live.",
  },
  {
    num: "04",
    timing: "Ongoing",
    title: "Campaign Launch and Weekly Optimization",
    desc: "Your campaigns go live, and we optimize them every week across search terms, audiences, creatives, bids and landing pages.",
  },
  {
    num: "05",
    timing: "Every month",
    title: "Performance Reporting and Monthly Strategy Review",
    desc: "You get a live dashboard, a monthly report and a strategy meeting to review results and plan the next month together.",
  },
];

const CERTIFICATIONS = [
  {
    name: "Google Partner",
    sub: "Google Ads Certified",
    desc: "Our team is certified in Google Ads search, shopping and Performance Max management, so every account is structured, tracked and optimized to current platform standards.",
    icon: <GoogleIcon className="w-6 h-6" />,
  },
  {
    name: "Meta Business Partner",
    sub: "Facebook & Instagram Ads",
    desc: "We hold Meta certification for Facebook and Instagram advertising, covering campaign structure, Pixel and Conversions API tracking, and creative testing frameworks.",
    icon: <MetaIcon className="w-7 h-6" />,
  },
  {
    name: "Google Analytics Certified",
    sub: "GA4 & Tag Manager",
    desc: "Certified in Google Analytics 4 and Tag Manager, so your events, conversions and reporting are configured correctly and the numbers you decide on can be trusted.",
    icon: <BarChart3 className="w-6 h-6" />,
  },
];

function AboutPage() {
  return (
    <Layout>
      {/* 1. Hero — matches Our Project / Services page design */}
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
            <span className="text-slate-900 font-semibold">About Us</span>
          </motion.nav>

          {/* Hero Main Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>About PreJoy Digital</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[36px] md:text-[42px] lg:text-[48px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Performance Marketing Built for{" "}
              <span className="text-blue-600 font-extrabold">Measurable Growth.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-2 sm:mt-2.5 text-xs sm:text-sm md:text-base text-slate-700 font-normal leading-relaxed max-w-2xl"
            >
              Google Ads, Meta Ads, SEO, Analytics, CRO, Automation and web development — one senior
              team working together to turn every click into measurable leads and sales.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. About The Agency — agency video left, heading + body copy right */}
      <section className="py-[50px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[46fr_54fr] gap-8 lg:gap-[20px] items-center">
            {/* Left — agency showreel video */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45 }}
              className="min-w-0"
            >
              <div className="overflow-hidden rounded-[15px] bg-[#0d1a2b] shadow-[0_18px_45px_-10px_rgba(13,26,43,0.45),0_6px_18px_-6px_rgba(13,26,43,0.25)] lg:shadow-[-20px_26px_60px_rgba(13,26,43,0.32),-6px_10px_24px_rgba(13,26,43,0.18),0_4px_12px_rgba(0,0,0,0.08)]">
                <video
                  className="block h-auto w-full"
                  src="https://res.cloudinary.com/ftc5vkht/video/upload/v1797422984/aboutus-prejoy.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="PreJoy Digital agency showreel"
                />
              </div>
            </motion.div>

            {/* Right — badge, heading, body copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="min-w-0 flex flex-col items-center lg:items-start"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-4">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>About The Agency</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight text-center lg:text-left">
                About The <span className="text-[#fe7304]">Agency</span>
              </h2>
              <div className="mt-4 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed font-normal text-center lg:text-left">
                <p>
                  PreJoy Digital is a performance marketing agency dedicated to delivering
                  measurable business growth.
                </p>
                <p>
                  Our team of 5 specialists covers Google Ads, Meta Ads, SEO, Analytics, CRO,
                  Automation and web development, all working together under one roof.
                </p>
                <p>
                  We&apos;ve helped 300+ brands worldwide turn visitors into leads and sales. At
                  PreJoy Digital, we measure success by real results you can track.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Vision — 2 cards, matching the service card style */}
      <section className="py-[50px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8 mb-10 sm:mb-14">
            <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>What Drives Us</span>
            </div>
            <h2 className="font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] tracking-tight text-center sm:text-right text-[#0d1a2b] sm:ml-auto">
              Our Mission &amp; <span className="text-[#fe7304]">Vision</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
            {MISSION_VISION.map((item, idx) => {
              const Icon = item.icon;
              // Card 1 (Our Mission) rests in the dark navy brand tone and
              // returns to the standard white card on hover.
              const isDark = idx === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className={`group flex flex-col h-full rounded-[20px] p-2.5 border shadow-2xs transition-all duration-300 ${
                    isDark
                      ? "bg-[#0d1a2b] border-[#1e2d40] hover:bg-white hover:border-slate-300 hover:shadow-md"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  <div className="px-2 pt-2">
                    <div
                      className={`flex h-[46px] w-[46px] items-center justify-center rounded-2xl border text-[#fe7304] transition-all duration-300 group-hover:scale-110 ${
                        isDark
                          ? "bg-white/10 border-white/10 group-hover:bg-white group-hover:border-slate-200/80"
                          : "bg-white border-slate-200/80"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="px-2 pt-3 pb-2 flex-1">
                    <h3
                      className={`font-heading font-bold text-base sm:text-lg tracking-tight transition-colors duration-300 ${
                        isDark ? "text-white group-hover:text-[#0d1a2b]" : "text-[#0d1a2b]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-[13px] leading-relaxed font-normal transition-colors duration-300 ${
                        isDark ? "text-white/70 group-hover:text-slate-600" : "text-slate-600"
                      }`}
                    >
                      {item.copy}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Proven Track Record — homepage About Us layout: copy left, animated 2x2 metric cards right */}
      <section className="py-[50px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left column: badge, two-tone heading, copy, CTA */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                  <span>Track Record</span>
                </div>
              </div>

              <h2 className="font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight">
                Proven Track
                <span className="block">
                  <span className="text-[#fe7304]">Record</span>
                </span>
              </h2>

              <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal mx-auto lg:mx-0">
                We measure success by real results you can track — revenue generated, brands grown
                worldwide, and campaigns that keep performing month after month.
              </p>

              <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
                <ExpandButton to="/contact" variant="orange" size="lg">
                  Book a Free Strategy Call
                </ExpandButton>
              </div>
            </div>

            {/* Right column: 2x2 metric cards with scroll separation + starburst */}
            <div className="lg:col-span-6">
              <AnimatedStatsGrid stats={STATS} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Process — reusable animated timeline (4 steps) */}
      <ProcessSection
        badge="Our Process"
        bg="bg-[#f5f6f8]"
        title={
          <>
            From Strategy to
            <span className="block">
              <span className="text-[#fe7304]">Measurable Results</span>
            </span>
          </>
        }
        steps={ABOUT_PROCESS_STEPS}
      />

      {/* 6. Our Team — reusable team section with About-specific copy */}
      <TeamSection
        badge="Our Team"
        heading={
          <>
            The Experts Driving
            <span className="block">
              <span className="text-[#fe7304]">Your Growth</span>
            </span>
          </>
        }
        showCta={false}
        showAll
      />

      {/* 7. How We Work — 5-step card grid */}
      <section className="py-[50px] bg-slate-50/70 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-10 mb-10 sm:mb-14">
            <div className="flex flex-col items-center sm:items-start gap-4 sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>How We Work</span>
              </div>
              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b] text-center sm:text-left">
                A Proven 5-Step Process to{" "}
                <span className="text-[#fe7304]">Grow Your Business</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-slate-600 font-body leading-relaxed text-center sm:text-right sm:ml-auto">
              You get a dedicated team and a clear plan every month, so you always know where your
              budget is going. We verify tracking before we scale spend.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {HOW_WE_WORK_STEPS.map((s, idx) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col h-full bg-white rounded-[20px] p-2.5 border border-slate-200 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between px-2 pt-2 pb-1">
                  <span className="font-heading font-extrabold text-[26px] sm:text-[30px] leading-none text-[#fe7304] tabular-nums select-none">
                    {s.num}
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-sky-100 bg-sky-50 px-2.5 py-1 text-[11px] font-heading font-semibold text-sky-700">
                    {s.timing}
                  </span>
                </div>
                <div className="px-2 pt-2 pb-2 flex-1">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#0d1a2b] tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Partner & Certification — copy left, certification cards stacked right */}
      <section className="py-[50px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            {/* Left column: badge, two-tone heading, supporting copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 text-center lg:text-left"
            >
              <div className="flex justify-center lg:justify-start mb-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                  <span>Partner &amp; Certification</span>
                </div>
              </div>

              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] tracking-tight text-[#0d1a2b]">
                Certified Experts You Can{" "}
                <span className="text-[#fe7304]">Trust With Your Budget</span>
              </h2>

              <p className="mt-4 font-body text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Our certifications are not just badges. They reflect the skills our team uses every
                day to manage, measure and grow real campaigns.
              </p>
            </motion.div>

            {/* Right column: certification cards, one by one */}
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
              {CERTIFICATIONS.map((c, idx) => (
                <motion.div
                  key={c.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group flex flex-col rounded-[20px] bg-white p-2.5 border border-slate-200 shadow-2xs transition-all duration-300 hover:border-slate-300 hover:shadow-md"
                >
                  <div className="flex items-center gap-3 px-2 pt-2">
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-white border border-slate-200/80 shrink-0 transition-transform duration-300 group-hover:scale-110">
                      {c.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-heading font-bold text-sm sm:text-base text-[#0d1a2b] tracking-tight">
                        {c.name}
                      </div>
                      <div className="mt-0.5 font-body text-xs text-[#2563eb] font-medium">
                        {c.sub}
                      </div>
                    </div>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fe7304]/10 text-[#fe7304] shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                    </span>
                  </div>
                  <p className="px-2 pt-3 pb-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                    {c.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Client Reviews — reuse the homepage testimonials section */}
      <TestimonialsSection
        badge="Client Stories"
        heading={
          <>
            Client Success Stories <span className="text-[#fe7304]">and Feedback</span>
          </>
        }
        description="Hear directly from founders and growth leaders who partnered with PreJoy Digital to engineer measurable, compounding revenue."
      />

      {/* 10. Pre-footer CTA — same design as the homepage pre-footer */}
      <PreFooterCTA
        badge="Let's Build Together"
        title={
          <>
            Ready to Partner With a <span className="text-[#fe7304]">Performance Agency?</span>
          </>
        }
        description="Book a 30-minute discovery session with our senior strategy team. No sales pressure — just actionable insights for your brand."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
      />
    </Layout>
  );
}
