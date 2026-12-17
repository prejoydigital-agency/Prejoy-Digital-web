import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ShieldCheck,
  Lock,
  Eye,
  FileCheck,
  Mail,
  Phone,
  Database,
  Cookie,
  UserCheck,
} from "lucide-react";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | PreJoy Digital" },
      {
        name: "description",
        content:
          "Read PreJoy Digital's Privacy Policy. Learn how we collect, use, and safeguard personal and business data across our marketing and analytics services.",
      },
      { property: "og:title", content: "Privacy Policy | PreJoy Digital" },
      {
        property: "og:description",
        content:
          "Learn how PreJoy Digital collects, uses, and safeguards personal and business data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

export function PrivacyPolicyPage() {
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
            <span className="text-slate-900 font-semibold">Privacy Policy</span>
          </motion.nav>

          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Legal &amp; Compliance</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight"
            >
              Privacy <span className="text-[#fe7304]">Policy</span>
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
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                PreJoy Digital LLC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;)
                respects your privacy and is committed to protecting the personal information you
                share with us.
              </p>
            </div>

            {/* Section 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  1
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Information We Collect
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 space-y-2">
                  <div className="flex items-center gap-2 text-[#0d1a2b] font-heading font-semibold text-sm">
                    <Database className="w-4 h-4 text-blue-600" />
                    <span>Contact &amp; Business Information</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Name, email address, phone number, company details, and project information
                    submitted through our contact forms or strategy call booking forms.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 space-y-2">
                  <div className="flex items-center gap-2 text-[#0d1a2b] font-heading font-semibold text-sm">
                    <Eye className="w-4 h-4 text-[#fe7304]" />
                    <span>Usage &amp; Analytics Data</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Non-personal browsing data, IP address, device type, and interaction metrics
                    collected via cookies, Google Analytics 4 (GA4), Google Tag Manager, and Meta
                    Pixel to measure site performance and marketing effectiveness.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  2
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  How We Use Your Information
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600">
                We use collected information strictly to:
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  "Schedule and conduct strategy consultations.",
                  "Provide requested digital marketing, advertising, analytics, SEO, and web development services.",
                  "Communicate project updates, proposals, and relevant service information.",
                  "Improve website performance, user experience, and campaign attribution.",
                ].map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                  >
                    <FileCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
                  3
                </span>
                <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">
                  Data Sharing &amp; Third-Party Tools
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <Lock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600">
                  We do not sell, rent, or trade your personal data. We only share data with trusted
                  third-party service providers (such as CRM platforms, calendar booking tools, and
                  analytics providers) strictly necessary to operate our business and deliver our
                  services.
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
                  Cookies &amp; Tracking
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <Cookie className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600">
                  You can disable cookies at any time through your browser settings. Continuing to
                  use our website constitutes consent to our standard analytics and performance
                  tracking practices.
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
                  Your Rights &amp; Contact
                </h2>
              </div>
              <div className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 flex items-start gap-3">
                <UserCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-600">
                  You may request access to, correction of, or deletion of your personal information
                  at any time by contacting us at{" "}
                  <a
                    href="mailto:prejoydigital@gmail.com"
                    className="font-semibold text-blue-600 hover:underline"
                  >
                    prejoydigital@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Quick Contact Footer Box */}
            <div className="mt-8 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50/80 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 lg:-mx-12 lg:-mb-12 p-6 sm:p-8 rounded-b-[24px] sm:rounded-b-[32px]">
              <div>
                <h3 className="font-heading font-bold text-base text-[#0d1a2b]">
                  Have privacy questions or data requests?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Our compliance team is ready to assist you.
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
            Ready to Scale Your Growth With a{" "}
            <span className="text-[#fe7304]">Trusted Partner?</span>
          </>
        }
        description="Let's build a predictable, high-ROAS marketing engine for your brand with full data transparency."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Explore Our Work"
        secondaryButtonTo="/projects"
      />
    </Layout>
  );
}
export default PrivacyPolicyPage;
