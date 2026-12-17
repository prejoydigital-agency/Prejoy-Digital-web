import React from "react";
import { motion } from "framer-motion";
import { ExpandButton } from "@/components/ui/ExpandButton";

export interface PreFooterCTAProps {
  badge?: string;
  title?: React.ReactNode;
  description?: string;
  buttonText?: string;
  buttonTo?: string;
  secondaryButtonText?: string;
  secondaryButtonTo?: string;
}

/**
 * PreFooterCTA — the pre-footer conversion banner shown across all pages.
 * Features a warm cream background canvas (#faf7f2) hosting an inset,
 * high-contrast dark (#0d1a2b) rounded card with the orange-dot pill badge,
 * two-tone headline, description, and the signature orange ExpandButton.
 * Content is customized per page while preserving the exact layout.
 */
export function PreFooterCTA({
  badge = "LET'S BUILD TOGETHER",
  title = (
    <>
      Let's Engineer Your <span className="text-[#fe7304]">Unfair Growth</span>{" "}
      <span className="text-[#fe7304]">Advantage.</span>
    </>
  ),
  description = "Schedule a complimentary 30-minute growth strategy session. We'll audit your current funnel and present 3 immediate opportunities to increase revenue.",
  buttonText = "Book a Free Strategy Call",
  buttonTo = "/contact",
  secondaryButtonText,
  secondaryButtonTo,
}: PreFooterCTAProps) {
  return (
    <section
      aria-label="Get started"
      className="relative w-full bg-[#faf7f2] py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] bg-[#0d1a2b] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center shadow-2xl border border-slate-800/80"
        >
          {/* Subtle warm orange ambient light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[560px] -translate-x-1/2 opacity-25 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(254,115,4,0.55) 0%, rgba(13,26,43,0) 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Pill Eyebrow Badge with Orange Dot */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-heading font-semibold text-slate-200 uppercase tracking-wider">
              <span className="h-2 w-2 rounded-full bg-[#fe7304]" />
              <span>{badge}</span>
            </div>

            {/* Headline */}
            <h2 className="mt-6 sm:mt-7 font-heading font-bold sm:font-extrabold text-[26px] sm:text-[38px] lg:text-[46px] leading-[1.18] text-white tracking-tight max-w-3xl mx-auto">
              {title}
            </h2>

            {/* Paragraph Subtitle */}
            <p className="mt-4 sm:mt-5 text-slate-300 font-body text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <ExpandButton to={buttonTo} variant="orange" size="lg">
                {buttonText}
              </ExpandButton>
              {secondaryButtonText && secondaryButtonTo && (
                <ExpandButton to={secondaryButtonTo} variant="secondary" size="lg">
                  {secondaryButtonText}
                </ExpandButton>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PreFooterCTA;
