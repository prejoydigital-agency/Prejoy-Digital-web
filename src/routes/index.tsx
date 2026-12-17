import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { CurvedArchCarousel } from "@/components/ui/CurvedArchCarousel";
import { ServicesMarquee } from "@/components/ui/ServicesMarquee";
import { ScrollScalingVideo } from "@/components/ui/ScrollScalingVideo";
import { CoreServicesSection } from "@/components/ui/CoreServicesSection";
import { LatestProjectsDarkSection } from "@/components/ui/LatestProjectsDarkSection";
import { TestimonialsSection } from "@/components/ui/TestimonialsSection";
import { FAQSection, HOME_FAQS } from "@/components/ui/FAQSection";
import { ProcessSection } from "@/components/ui/ProcessSection";
import { TeamSection } from "@/components/ui/TeamSection";
import { canonicalLink, faqPageSchema, jsonLdScript } from "@/lib/structured-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PreJoy Digital | Modern Growth Marketing & Web Engineering" },
      {
        name: "description",
        content:
          "High-converting full-service digital marketing agency specializing in Website Design, SEO, AIO, Google Ads, and Meta Ads.",
      },
      {
        property: "og:title",
        content: "PreJoy Digital | Modern Growth Marketing & Web Engineering",
      },
      {
        property: "og:description",
        content:
          "Scale your revenue with high-ROI paid acquisition, technical SEO & AIO, and conversion-engineered websites.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PreJoy Digital" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "PreJoy Digital | Modern Growth Marketing & Web Engineering",
      },
      {
        name: "twitter:description",
        content:
          "Scale your revenue with high-ROI paid acquisition, technical SEO & AIO, and conversion-engineered websites.",
      },
    ],
    links: [canonicalLink("/")],
    // AEO: the on-page FAQ block is mirrored as FAQPage markup so answer
    // engines and Google can quote the answers directly.
    scripts: [jsonLdScript(faqPageSchema(HOME_FAQS))],
  }),
  component: HomePage,
});

function HomePage() {
  // No loading overlay anymore — the hero entrance plays immediately on mount.
  const heroReveal = { opacity: 1, y: 0 };

  return (
    <Layout isHome={true}>
      {/* 1. Full-Bleed Hero Section (orange S-curve gradient, starts at top:0 behind transparent Navbar) */}
      <section className="relative min-h-[770px] sm:min-h-[950px] sm:h-[950px] lg:h-[1100px] lg:min-h-[1100px] flex flex-col justify-start sm:justify-between overflow-hidden pt-[50px] sm:pt-24 lg:pt-20 pb-0">
        {/* Full-bleed orange serpentine gradient background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

        {/* Hero Content (with extra 60px top padding over title) */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-[80px] sm:pt-[60px]">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={heroReveal}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-extrabold text-[clamp(24px,calc(8.6vw_-_2px),32px)] sm:text-[40px] md:text-[46px] lg:text-[68px] tracking-tight text-slate-900 leading-[1.14] sm:leading-[1.1] lg:leading-[1.08] text-center"
          >
            <span className="block">
              Data-Driven <span className="text-blue-600">Ads</span> That
            </span>
            <span className="block">
              Deliver Qualified <span className="text-blue-600 italic font-medium">Leads</span>
            </span>
            <span className="block">
              <span className="text-blue-600 italic font-medium">&amp; Sales</span>, Not Just{" "}
              <span className="text-blue-600 italic font-medium">Clicks</span>.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={heroReveal}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 sm:mt-6 max-w-2xl lg:max-w-[772px] mx-auto text-[15px] sm:text-lg md:text-xl text-slate-700 font-normal leading-relaxed px-1 sm:px-0"
          >
            Spending on ads but not seeing enough leads &amp; sales? PreJoy Digital is a team of
            Google Ads, Meta Ads, analytics and AI automation experts who fix your tracking, cut
            wasted spend, automate your business workflows, and turn every click into qualified
            leads and sales you can measure.
          </motion.p>

          {/* Dual CTAs side-by-side with responsive hero sizing */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={heroReveal}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 sm:mt-8 flex flex-row flex-wrap items-center justify-center gap-2 max-[339px]:gap-1.5 sm:gap-4"
          >
            <ExpandButton to="/contact" variant="orange" size="hero">
              Start Your Project
            </ExpandButton>

            <ExpandButton to="/projects" variant="secondary" size="hero">
              View Our Work
            </ExpandButton>
          </motion.div>
        </div>

        {/* Curved Arch Carousel */}
        <div className="relative z-10 w-full mt-[20px] sm:mt-12 -mb-2 sm:-mb-3">
          <CurvedArchCarousel />
        </div>
      </section>

      {/* Marquee pill badges with orange burst icons */}
      <ServicesMarquee />

      {/* Scroll sentinel — the client feedback widget appears once this passes the viewport bottom */}
      <div data-feedback-trigger aria-hidden="true" className="h-px w-full" />

      {/* 2. Scroll-Scaling Showreel Video with About Us Story & Metric Grid */}
      <ScrollScalingVideo
        badge="About us"
        heading="PreJoy Digital Creates Impactful Digital Strategies For Growth"
        description="We're not just another marketing agency. Our strategists, creatives, and tech experts help businesses grow with data-driven insights and bold creativity."
        buttonText="About Our Story"
        buttonTo="/about"
        videoEyebrow="Agency Showreel"
        videoTitle="Watch how we engineer predictable growth"
        youtubeUrl="https://youtu.be/k5AdKjdT0Pc?si=YKVX4UvIOP-UhP5F"
        poster="https://img.youtube.com/vi/k5AdKjdT0Pc/maxresdefault.jpg"
        hideVideo
      />

      {/* 3. Core Services Grid Section (Matching reference design) */}
      <CoreServicesSection />

      {/* 4. Latest Projects Dark Section (watermark & horizontal infinite cards) */}
      <LatestProjectsDarkSection />

      {/* 5. Client Video Testimonials */}
      <TestimonialsSection />

      {/* 6. Our Process Section (before FAQ) */}
      <ProcessSection />

      {/* 6.5. Our Team Section */}
      <TeamSection showAll showCta={false} />

      {/* 7. Frequently Asked Questions Section */}
      <FAQSection />
    </Layout>
  );
}
