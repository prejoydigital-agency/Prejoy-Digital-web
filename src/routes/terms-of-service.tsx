import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Scale,
  Briefcase,
  AlertCircle,
  CreditCard,
  Copyright,
  ShieldAlert,
  RefreshCw,
  Mail,
  Phone,
} from "lucide-react";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service | PreJoy Digital" },
      {
        name: "description",
        content:
          "Read PreJoy Digital's Terms of Service governing our performance marketing, advertising, web development, and digital consulting engagements.",
      },
      { property: "og:title", content: "Terms of Service | PreJoy Digital" },
      {
        property: "og:description",
        content:
          "Read PreJoy Digital's Terms of Service governing our performance marketing and consulting engagements.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsOfServicePage,
});

export function TermsOfServicePage() {
  return (
    <Layout>
      {/* 1. Hero — S-curve gradient with breadcrumb */}
      <section className="relative h-[280px] sm:h-[320px] lg:h-[360px] flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-6 sm:pb-8">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between h-full">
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
            <span className="text-slate-900 font-semibold">Terms of Service</span>
          </motion.nav>

          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Agreements &amp; Standards</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight"
            >
              Terms of <span className="text-[#fe7304]">Service</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-xs sm:text-sm text-slate-600 mt-1.5 font-body"
            >
              Effective Date: January 1, 2026
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. Content Body */}
      <section className="py-[50px] bg-slate-50/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[24px] sm:rounded-[32px] border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs space-y-10 text-slate-700 font-body leading-relaxed">
            {/* Intro callout */}
            <div className="p-5 rounded-2xl bg-[#0d1a2b]/[0.03] border border-slate-200/70 flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                <Scale className="w-5 h-5" />
              </div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                By accessing this website or engaging PreJoy Digital LLC (&ldquo;Agency,&rdquo;
                &ldquo;we,&rdquo; or &ldquo;us&rdquo;), you agree to the following terms:
              </p>
            </div>

            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  1
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Scope of Services
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  PreJoy Digital LLC provides performance marketing, paid advertising (Google Ads,
                  Meta Ads, YouTube Ads), analytics/tracking setup, conversion rate optimization
                  (CRO), SEO/GEO, and web development services. Specific deliverables, timelines,
                  and fees are governed by individual client agreements or statements of work.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  2
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  No Guaranteed Outcomes
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  While we apply proven strategies and data-driven optimization, digital marketing,
                  ad platform performance, search rankings, and sales outcomes depend on market
                  conditions, ad spend, third-party platform algorithms, and client product/offer
                  factors. Case studies and past metrics represent historical client results and do
                  not guarantee identical future performance.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  3
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Client Responsibilities &amp; Ad Spend
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <CreditCard className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Clients are responsible for providing timely account access, accurate business
                  information, and compliant ad creatives/landing pages. Third-party advertising
                  spend (e.g., Google, Meta) is paid directly by the client to the respective ad
                  platforms unless explicitly agreed otherwise in writing.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  4
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Intellectual Property
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <Copyright className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  All website content, branding, copy, and proprietary frameworks on this site
                  belong to PreJoy Digital LLC. Upon full payment for client projects, ownership of
                  final agreed deliverables transfers to the client, excluding pre-existing agency
                  tools, templates, or third-party licensed assets.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  5
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Limitation of Liability
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  To the maximum extent permitted by law, PreJoy Digital LLC shall not be liable for
                  any indirect, incidental, consequential, or lost-profit damages arising from
                  website use, third-party platform suspensions, tracking changes, or marketing
                  campaign performance. Total liability under any engagement shall not exceed the
                  service fees paid to us for the specific service giving rise to the claim.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  6
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Updates &amp; Contact
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We reserve the right to update these terms at any time. For legal or service
                  inquiries, contact us at{" "}
                  <a
                    href="mailto:prejoydigital@gmail.com"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    prejoydigital@gmail.com
                  </a>{" "}
                  or{" "}
                  <a
                    href="tel:+8801935406682"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    +880 1935-406682
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Quick Contact Footer Box */}
            <div className="mt-8 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/80 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 lg:-mx-12 lg:-mb-12 p-6 sm:p-8 rounded-b-[24px] sm:rounded-b-[32px]">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0d1a2b]">
                  Have questions about these terms or a contract?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Reach out to our leadership team for clear, transparent guidance.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="mailto:prejoydigital@gmail.com"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d1a2b] hover:bg-slate-800 text-white font-heading font-semibold text-xs transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-orange-400" />
                  <span>Email Us</span>
                </a>
                <a
                  href="tel:+8801935406682"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-[#0d1a2b] font-heading font-semibold text-xs transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-600" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pre-Footer Call to Action */}
      <PreFooterCTA
        title={
          <>
            Ready to Partner With an{" "}
            <span className="text-[#fe7304]">Accountable Growth Agency?</span>
          </>
        }
        description="Experience transparent, data-driven marketing with clear deliverables, honest communication, and measurable ROAS."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Explore Our Work"
        secondaryButtonTo="/projects"
      />
    </Layout>
  );
}
export default TermsOfServicePage;
