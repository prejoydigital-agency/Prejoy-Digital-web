import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

/** Exported so the home route can emit matching FAQPage structured data. */
export const HOME_FAQS: FAQItem[] = [
  {
    id: 1,
    question: "What services does your agency offer?",
    answer:
      "We provide end-to-end digital growth solutions across five core pillars: custom conversion-focused Website Design & Landing Pages, technical & on-page SEO, modern AI Search Optimization (AIO), high-ROI Google Ads, and targeted Meta (Facebook & Instagram) acquisition campaigns.",
  },
  {
    id: 2,
    question: "How do you measure success?",
    answer:
      "We track real, verified business outcomes rather than vanity metrics. Our core KPIs include Return on Ad Spend (ROAS), Customer Acquisition Cost (CAC), pipeline conversion rates, qualified lead volume, and bottom-line client revenue growth.",
  },
  {
    id: 3,
    question: "How long does it take to see results?",
    answer:
      "Paid advertising campaigns on Google and Meta typically deliver qualified traffic and initial conversion signals within the first 7 to 14 days. Comprehensive SEO and AIO momentum usually compounds over 60 to 90 days as domain authority builds.",
  },
  {
    id: 4,
    question: "Will I get regular updates on campaigns?",
    answer:
      "Yes. You receive live, 24/7 access to our real-time analytics dashboard, alongside weekly executive sprint summaries and bi-weekly strategic sync calls with your dedicated growth lead.",
  },
  {
    id: 5,
    question: "How do I know which service is right for me?",
    answer:
      "During our initial 30-minute discovery call, we conduct a rapid audit of your current customer acquisition channels, market competition, and unit economics to recommend the exact high-leverage mix for your business stage.",
  },
  {
    id: 6,
    question: "How do I get started with your agency?",
    answer:
      "Getting started is simple. Book a complimentary strategy session via our contact page, share your core growth objectives, and we will formulate a tailor-made 90-day execution roadmap within 48 hours.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-label="Frequently Asked Questions"
      className="py-[50px] bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Pill, Title, Description, and CTA Button */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start lg:sticky lg:top-24">
            {/* Pill badge matching site style with orange dot */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>FAQ</span>
            </div>

            {/* Heading in agency typography */}
            <h2 className="mt-4 font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] text-slate-900 tracking-tight text-center lg:text-left">
              Frequently Asked
              <span className="block text-[#fe7304]">Questions!</span>
            </h2>

            {/* Subtitle in Poppins */}
            <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-md text-center lg:text-left mx-auto lg:mx-0">
              Explore answers to frequently asked questions about our services, pricing, and
              process, helping you make informed decisions.
            </p>

            {/* Contact Us CTA Button */}
            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
              <ExpandButton to="/contact" variant="orange" size="sm">
                Contact Us
              </ExpandButton>
            </div>
          </div>

          {/* Right Column: Outer rounded card container with accordion list */}
          <div className="lg:col-span-7 rounded-[26px] border border-slate-200/70 bg-[#f8fafc]/70 p-3 sm:p-5 shadow-xs">
            <div className="flex flex-col gap-3">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-[16px] border border-slate-200/80 bg-white shadow-2xs transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 flex-1">
                        {/* Number indicator in rich orange (no brackets) */}
                        <span className="font-mono text-sm sm:text-base font-semibold text-[#ef7d0a] shrink-0 select-none">
                          {item.id}
                        </span>

                        <span className="font-heading font-bold text-base sm:text-lg text-slate-900 leading-snug">
                          {item.question}
                        </span>
                      </div>

                      {/* Plus / Minus toggle pill */}
                      <span
                        className={`shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
                          isOpen
                            ? "bg-[#ef7d0a]/10 text-[#ef7d0a]"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 transition-transform duration-200" />
                        ) : (
                          <Plus className="w-4 h-4 transition-transform duration-200" />
                        )}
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
  );
}

export default FAQSection;
