import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, canonicalLink, jsonLdScript } from "@/lib/structured-data";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { CalEmbed } from "@/components/ui/CalEmbed";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { motion } from "framer-motion";
import { Mail, Phone, Facebook, Instagram, Linkedin, ChevronRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | PreJoy Digital Growth Agency" },
      {
        name: "description",
        content:
          "Connect with PreJoy Digital's growth team for consultations, technical audits, or campaign inquiries.",
      },
      {
        property: "og:title",
        content: "Contact Us | PreJoy Digital Growth Agency",
      },
      {
        property: "og:description",
        content: "Reach out to our senior growth strategists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/contact")],
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ),
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <Layout>
      {/* 1. Hero — S-curve gradient with breadcrumb */}
      <section className="relative h-[290px] sm:h-[340px] lg:h-[400px] flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-6 sm:pb-8">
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
            <span className="text-slate-900 font-semibold">Contact</span>
          </motion.nav>

          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Direct Communications</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight"
            >
              Start a Conversation With
              <span className="block">Our Strategists.</span>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Contact Section (Strict py-[50px]) */}
      <section className="py-[50px] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Column: Direct Contact Cards & Socials */}
            <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
              <div>
                <span className="text-xs font-heading font-bold text-blue-600 tracking-wider uppercase">
                  Contact Information
                </span>
                <h2 className="mt-1 font-heading font-semibold text-[26px] sm:text-3xl text-[#0d1a2b]">
                  We're Here to Accelerate Your Pipeline.
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  We answer inquiries within 4 business hours. If you need immediate booking, feel
                  free to schedule on our live calendar.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-heading font-bold text-slate-500 uppercase tracking-wider">
                      Email
                    </div>
                    <a
                      href="mailto:prejoydigital@gmail.com"
                      className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors break-all"
                    >
                      prejoydigital@gmail.com
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-heading font-bold text-slate-500 uppercase tracking-wider">
                      Phone
                    </div>
                    <a
                      href="tel:+8801935406682"
                      className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                    >
                      +880 1935-406682
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center sm:text-left">
                <div className="text-xs font-heading font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Follow Our Research &amp; Insights:
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  {/* Brand colours are permanent (no hover swap) */}
                  <a
                    href="https://www.facebook.com/prejoydigital"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#1877F2] text-white"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://wa.me/8801935406682?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-[#25D366] text-white"
                    aria-label="WhatsApp"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/prejoydigital/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#E4405F] text-white"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/prejoydigital"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#0A66C2] text-white"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Live Cal.com Booking Calendar */}
            <div className="lg:col-span-8 order-1 lg:order-2">
              <div className="rounded-3xl bg-[#0f172b] border border-[#0f172b] shadow-xs overflow-hidden">
                <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-5">
                  <span className="text-xs font-heading font-bold text-white/80 tracking-wider uppercase">
                    Live Calendar
                  </span>
                  <h3 className="mt-1 font-heading font-semibold text-xl sm:text-2xl text-white">
                    Book a Free 30-Minute Strategy Call
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                    Pick a slot that works for you — you'll get a Google Meet link instantly.
                  </p>
                </div>

                <div className="border-t border-white/25 bg-white">
                  <CalEmbed />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
