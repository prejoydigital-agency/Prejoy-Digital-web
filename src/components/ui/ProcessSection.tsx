import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export interface ProcessStep {
  step: string;
  tag: string;
  title: string;
  desc: string;
}

export interface ProcessSectionProps {
  badge?: string;
  title?: React.ReactNode;
  description?: string;
  steps?: ProcessStep[];
  bg?: string;
  /** "default" = badge left / title right. "split" = badge + title left, description right. */
  align?: "default" | "split";
}

const DEFAULT_STEPS: ProcessStep[] = [
  {
    step: "01",
    tag: "Week 1",
    title: "Discovery & Audit",
    desc: "We run a deep-dive analysis of your conversion funnel, competitor ad angles, technical crawl health, and keyword opportunities.",
  },
  {
    step: "02",
    tag: "Week 2",
    title: "Blueprint & Architecture",
    desc: "We engineer wireframes, messaging hierarchy, targeted ad structures, and AIO knowledge citations for your funnel.",
  },
  {
    step: "03",
    tag: "Week 3–4",
    title: "Rapid Deployment",
    desc: "We build and launch high-converting landing pages, live tracking pixels, and high-ROI ad campaigns inside 14 days.",
  },
  {
    step: "04",
    tag: "Ongoing",
    title: "Scale & Optimize",
    desc: "We analyze real-time attribution, prune ad waste, double down on winning hooks, and scale ROAS aggressively.",
  },
];

/**
 * One timeline row: an orange numbered badge sitting on the vertical line,
 * with the card alternating LEFT / RIGHT on desktop. On mobile the line moves
 * to the left edge and all cards stack to its right (classic roadmap).
 *
 * Scroll-linked: the card continuously glides in from its own side as the row
 * travels up through the viewport, and glides back out when you scroll away.
 * Only transform/opacity animate (GPU-composited) for a smooth 60fps feel.
 */
function ProcessTimelineRow({
  item,
  isLeft,
  slide,
}: {
  item: ProcessStep;
  isLeft: boolean;
  slide: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);

  // Progress runs while the row travels from the bottom edge of the viewport
  // up to ~55% height — cards track the scroll position continuously.
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 100%", "start 55%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.4,
  });

  const x = useTransform(smooth, [0, 1], [(isLeft ? -1 : 1) * slide, 0]);
  const opacity = useTransform(smooth, [0, 0.45], [0, 1]);
  const badgeScale = useTransform(smooth, [0, 0.5], [0.3, 1]);

  return (
    <div ref={rowRef} className="relative md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
      {/* Numbered badge centered on the timeline line */}
      <motion.span
        style={{ scale: badgeScale, opacity }}
        className="absolute left-0 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-[#fe4800] to-[#ef7d0a] font-heading text-[11px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(254,115,4,0.6)] select-none will-change-transform md:left-1/2 md:h-10 md:w-10 md:-translate-x-1/2 md:text-[13px]"
      >
        {item.step}
      </motion.span>

      {/* Card */}
      <motion.article
        style={{ x, opacity }}
        className={`relative z-[1] ml-12 rounded-[16px] border border-slate-200 bg-white p-5 shadow-[0_12px_32px_-22px_rgba(15,23,42,0.18)] transition-[border-color,box-shadow] duration-300 will-change-transform hover:border-[#fe4800]/45 hover:shadow-[0_18px_40px_-22px_rgba(15,23,42,0.25)] sm:ml-14 sm:p-6 md:ml-0 ${
          isLeft ? "md:col-start-1" : "md:col-start-2"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading font-bold text-[16px] leading-snug tracking-tight text-[#0d1a2b] sm:text-[17px]">
            {item.title}
          </h3>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-sky-100 bg-sky-50 px-2.5 py-1 text-[11px] font-heading font-semibold text-sky-700">
            {item.tag}
          </span>
        </div>
        <p className="mt-2 font-body text-xs leading-relaxed text-slate-600 sm:text-sm">
          {item.desc}
        </p>
      </motion.article>
    </div>
  );
}

/**
 * ProcessSection
 *
 * Alternating vertical timeline (like a roadmap): a single vertical line down
 * the middle with numbered badges (01–04) on it; cards alternate one on the
 * left, one on the right. On mobile/tablet-narrow the line sits on the left
 * and all cards flow to its right.
 */
export function ProcessSection({
  badge = "Our Process",
  title,
  description,
  steps = DEFAULT_STEPS,
  bg = "bg-[#f5f6f8]",
  align = "default",
}: ProcessSectionProps) {
  const [slide, setSlide] = useState(48);

  useEffect(() => {
    const update = () => setSlide(window.innerWidth < 768 ? 28 : 48);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const defaultTitle = (
    <>
      A 4-Step Framework
      <span className="block">
        <span className="text-[#fe7304]">Engineered for Growth</span>
      </span>
    </>
  );

  return (
    <section aria-label="Our Process" className={`overflow-hidden py-[60px] lg:py-[80px] ${bg}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {align === "split" ? (
          /* Split header — badge + title left, description right (same line on desktop);
              stacked & centered one-by-one on mobile */
          <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:gap-10 lg:mb-16">
            <div className="flex flex-col items-center gap-4 sm:items-start sm:gap-5">
              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>{badge}</span>
              </div>
              <h2 className="text-center font-heading text-[26px] font-semibold leading-[1.14] tracking-tight text-[#0d1a2b] sm:text-left sm:text-[36px] lg:text-[44px]">
                {title ?? defaultTitle}
              </h2>
            </div>
            {description && (
              <p className="ml-auto max-w-md text-center font-body text-sm leading-relaxed text-slate-600 sm:text-right sm:text-base">
                {description}
              </p>
            )}
          </div>
        ) : (
          <>
            {/* Header — badge left, title right (matching Our Services layout) */}
            <div className="mb-12 flex flex-col items-center gap-4 lg:flex-row lg:items-start lg:gap-10 lg:mb-16">
              <div className="shrink-0 lg:pt-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                  <span>{badge}</span>
                </div>
              </div>
              <div className="flex-1 text-center lg:text-right">
                <h2 className="font-heading text-[26px] font-semibold leading-[1.14] tracking-tight text-[#0d1a2b] sm:text-[36px] lg:text-[44px]">
                  {title ?? defaultTitle}
                </h2>
              </div>
            </div>

            {description && (
              <p className="mx-auto -mt-6 mb-10 max-w-2xl text-center font-body text-sm leading-relaxed text-slate-600 sm:-mt-8 sm:mb-12 sm:text-base lg:mx-0 lg:text-left">
                {description}
              </p>
            )}
          </>
        )}

        {/* Alternating center-line timeline */}
        <div className="relative">
          {/* Vertical line — orange gradient, fades toward the bottom */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 top-2 left-[17px] w-0.5 rounded-full bg-linear-to-b from-[#fe4800] via-[#fe7304]/55 to-[#ef7d0a]/10 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-6 md:space-y-10">
            {steps.map((item, idx) => (
              <ProcessTimelineRow
                key={item.step}
                item={item}
                isLeft={idx % 2 === 0}
                slide={slide}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
