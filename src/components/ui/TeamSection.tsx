import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { isVideoModalActive } from "@/lib/video-modal-state";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface TeamSectionProps {
  badge?: string;
  heading?: React.ReactNode;
  description?: string;
  /** Shows the "See All" button that links to the About Us page. */
  showCta?: boolean;
  /** Render every team member (About Us page) instead of the first `limit`. */
  showAll?: boolean;
  /** How many cards to show on desktop/tablet when `showAll` is false. */
  limit?: number;
}

const TEAM: TeamMember[] = [
  {
    id: "pretom",
    name: "Pretom Sarkar",
    role: "Senior Google Ads & Web Analytics Expert",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451918/Pretom_sarkar.webp",
  },
  {
    id: "joy",
    name: "Joy Krishna Majumder",
    role: "Senior Meta & Google Ads Expert",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451923/joy.webp",
  },
  {
    id: "hasan",
    name: "MD. Hasan",
    role: "Automation Specialist, AI Agent & Full-Stack Developer",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451916/MD.Hasan.webp",
  },
  {
    id: "tufan",
    name: "Md Anik Hossan Tufan",
    role: "SEO Expert | Technical SEO, AEO & GEO Specialist",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451915/Md_Anik_Hossan_Tufan.webp",
  },
  {
    id: "sadman",
    name: "Sadman Zakaria",
    role: "Web Design & CRM Automation Specialist",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451914/sadman.jpg",
  },
];

/** Cached layout numbers for the mobile carousel — read once, never per frame. */
interface CarouselMetrics {
  /** Horizontal centre of each card, in scroller content coordinates. */
  centers: number[];
  /** Distance between two neighbouring card centres. */
  step: number;
  /** Half the visible width of the scroll container. */
  viewportCenter: number;
}

const EMPTY_METRICS: CarouselMetrics = { centers: [], step: 301, viewportCenter: 0 };

/** Active card scale (centred) and resting scale (one card away). */
const ACTIVE_SCALE = 1.05;
const IDLE_SCALE = 0.88;

/**
 * TeamCard — no entrance animation. On mobile the only motion is the focus
 * scale, driven by a Framer Motion value (GPU transform only, no re-renders).
 */
function TeamCard({
  member,
  index,
  scale,
  fluid = false,
}: {
  member: TeamMember;
  index: number;
  scale?: MotionValue<number>;
  /** Desktop grid: fill the column width while keeping the 285 × 360 ratio. */
  fluid?: boolean;
}) {
  // Mobile carousel keeps the fixed 285 × 360 card. The desktop grid uses a
  // fluid card so all five always fit inside the site's content width.
  const cardClass = fluid
    ? "group relative overflow-hidden rounded-[18px] border border-slate-200/80 bg-white shadow-[0_12px_32px_-10px_rgba(13,26,43,0.18)] w-full aspect-[285/360]"
    : "group relative shrink-0 overflow-hidden rounded-[18px] border border-slate-200/80 bg-white shadow-[0_12px_32px_-10px_rgba(13,26,43,0.18)] w-[285px] h-[360px]";

  const content = (
    <>
      {/* Photo — fills the fixed 285 × 360 card */}
      <div className="relative h-full w-full overflow-hidden bg-[#0d1a2b]">
        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          draggable={false}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Bottom gradient scrim */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/70 via-black/15 to-transparent" />
      </div>

      {/* Info bar — solid white bar, name/role on left, 01/02 at right bottom, no divider */}
      <div className="absolute inset-x-0 bottom-0 p-3">
        <div className="flex items-end justify-between gap-3 rounded-[12px] bg-white px-4 py-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.28)]">
          <div className="min-w-0 flex-1">
            <h3 className="font-heading font-semibold text-sm lg:text-base text-[#0d1a2b] leading-tight tracking-tight">
              {member.name}
            </h3>
            <p className="font-body text-[11px] lg:text-xs text-slate-500 font-normal mt-0.5 leading-snug">
              {member.role}
            </p>
          </div>
          <span className="font-heading font-bold text-sm sm:text-base text-[#ef7d0a] leading-none shrink-0 pb-0.5">
            0{index + 1}
          </span>
        </div>
      </div>
    </>
  );

  // Desktop/tablet render a plain card; only the mobile carousel needs the
  // Framer Motion transform. Branching keeps the optional `style` prop from
  // ever being passed as `undefined` (exactOptionalPropertyTypes).
  if (!scale) {
    return <article className={cardClass}>{content}</article>;
  }

  return (
    <motion.article
      style={{ scale, willChange: "transform", transformOrigin: "50% 50%" }}
      className={cardClass}
    >
      {content}
    </motion.article>
  );
}

/**
 * MobileTeamCard — scales purely from its distance to the horizontal centre of
 * the scroll container: the card sitting in the middle of the viewport is the
 * largest (1.05) and cards drift down to 0.88 as they move toward either side.
 */
function MobileTeamCard({
  member,
  index,
  scrollX,
  metrics,
  layoutVersion,
}: {
  member: TeamMember;
  index: number;
  scrollX: MotionValue<number>;
  metrics: { current: CarouselMetrics };
  layoutVersion: MotionValue<number>;
}) {
  const reduce = useReducedMotion();

  // Two inputs: the live scroll offset plus a layout counter that is bumped on
  // every measure, so the scale is recomputed the moment the real card
  // positions are known — not only on the next scroll event.
  const scale = useTransform<number, number>([scrollX, layoutVersion], (values) => {
    if (reduce) return 1;
    const x = values[0] ?? 0;
    const { centers, step, viewportCenter } = metrics.current;
    const center = centers[index];

    // How far this card's centre is from the centre of the visible viewport,
    // expressed in "cards". 0 = perfectly centred. Before the first measure the
    // cards are evenly spaced from a centred first card, so `index` is exact.
    const distance =
      center === undefined
        ? Math.abs(index - x / step)
        : Math.abs(center - (x + viewportCenter)) / step;

    const t = Math.min(1, distance);
    // Smoothstep so the scale eases in and out instead of snapping linearly.
    const eased = t * t * (3 - 2 * t);
    return ACTIVE_SCALE - (ACTIVE_SCALE - IDLE_SCALE) * eased;
  });

  return <TeamCard member={member} index={index} scale={scale} />;
}

/**
 * TeamSection — team members.
 * - Desktop & tablet: static grid (up to `limit` cards, or all when `showAll`).
 * - Mobile: horizontal scroll-snap carousel. The first card starts centred in
 *   the viewport at full scale with the next card peeking in from the right;
 *   swiping scales whichever card reaches the centre up and eases the others
 *   down. Transform-only motion driven by a Framer Motion value, with all
 *   layout numbers cached up front, so no layout work happens while scrolling.
 * - Only the bottom dots are shown on mobile (no arrows).
 */
export function TeamSection({
  badge = "Our Team",
  heading,
  description,
  showCta = true,
  showAll = false,
  limit = 4,
}: TeamSectionProps = {}) {
  const members = showAll ? TEAM : TEAM.slice(0, limit);

  // Preload team images so the mobile carousel never janks.
  useEffect(() => {
    for (const m of TEAM) {
      const img = new Image();
      img.src = m.image;
      img.decoding = "async";
    }
  }, []);

  // ---- Mobile centre-based focus scale --------------------------------
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rafRef = useRef(0);
  const metricsRef = useRef<CarouselMetrics>(EMPTY_METRICS);

  // Auto-scroll bookkeeping: paused while the visitor is interacting with the
  // carousel, and while the carousel is off screen.
  const reduceMotion = useReducedMotion();
  const interactingRef = useRef(false);
  const visibleRef = useRef(true);
  const resumeTimerRef = useRef(0);

  // Raw horizontal scroll offset of the carousel. No spring: the value tracks
  // the finger / snap animation exactly, so the scale never lags behind.
  const scrollX = useMotionValue(0);
  // Bumped after every measure so the scale transforms recompute immediately.
  const layoutVersion = useMotionValue(0);

  const [activeIndex, setActiveIndex] = useState(0);

  /** Cache every card centre + the viewport centre. Runs on mount and resize. */
  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const centers = cardRefs.current.map((el) =>
      el ? el.offsetLeft + el.offsetWidth / 2 : Number.NaN,
    );
    const valid = centers.filter((c) => !Number.isNaN(c));
    const firstCenter = valid[0];
    const secondCenter = valid[1];
    const step =
      firstCenter !== undefined && secondCenter !== undefined
        ? Math.max(1, secondCenter - firstCenter)
        : 296;

    metricsRef.current = {
      centers,
      step,
      viewportCenter: scroller.clientWidth / 2,
    };

    layoutVersion.set(layoutVersion.get() + 1);
  }, [layoutVersion]);

  const syncActiveIndex = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const { centers, viewportCenter } = metricsRef.current;
    const position = scroller.scrollLeft + viewportCenter;

    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    centers.forEach((center, i) => {
      if (Number.isNaN(center)) return;
      const distance = Math.abs(center - position);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });

    setActiveIndex((prev) => (prev === best ? prev : best));
  }, []);

  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Motion value update is synchronous and render-free — the scale follows
    // the scroll on the same frame.
    scrollX.set(scroller.scrollLeft);

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      syncActiveIndex();
    });
  }, [scrollX, syncActiveIndex]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    measure();
    // Re-measure once the first paint settles (fonts / images can shift widths).
    const frame = window.requestAnimationFrame(() => {
      measure();
      scrollX.set(scroller.scrollLeft);
    });

    const observer = new ResizeObserver(() => measure());
    observer.observe(scroller);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [measure, scrollX, members.length]);

  // ---- Mobile auto-scroll ---------------------------------------------
  // Gently advances the carousel one card at a time with smooth easing.
  // It pauses the moment the visitor touches / scrolls it, resumes after a short
  // idle gap, and stays still while the carousel is off screen or when reduced motion is requested.
  useEffect(() => {
    if (reduceMotion) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const pause = () => {
      interactingRef.current = true;
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = window.setTimeout(() => {
        interactingRef.current = false;
      }, 5000);
    };

    const advance = () => {
      if (interactingRef.current || !visibleRef.current || isVideoModalActive()) return;
      const { centers } = metricsRef.current;
      const count = members.length;
      if (count < 2) return;

      // Which card is centred right now.
      const position = scroller.scrollLeft + scroller.clientWidth / 2;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      centers.forEach((center, i) => {
        if (Number.isNaN(center)) return;
        const distance = Math.abs(center - position);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });

      const nextIndex = (best + 1) % count;
      const targetCenter = centers[nextIndex];
      if (targetCenter === undefined || Number.isNaN(targetCenter)) return;

      const targetScroll = Math.max(0, targetCenter - scroller.clientWidth / 2);
      const startScroll = scroller.scrollLeft;
      const distance = targetScroll - startScroll;
      const startTime = performance.now();
      const duration = 750; // Smooth 750ms easeInOutCubic transition

      function easeInOutCubic(t: number): number {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function step(now: number) {
        if (interactingRef.current) return;
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        scroller!.scrollLeft = startScroll + distance * easeInOutCubic(progress);
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    };

    const interval = window.setInterval(advance, 3800);

    scroller.addEventListener("pointerdown", pause, { passive: true });
    scroller.addEventListener("touchstart", pause, { passive: true });
    scroller.addEventListener("wheel", pause, { passive: true });

    const visibility = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.25 },
    );
    visibility.observe(scroller);

    return () => {
      window.clearInterval(interval);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
      scroller.removeEventListener("pointerdown", pause);
      scroller.removeEventListener("touchstart", pause);
      scroller.removeEventListener("wheel", pause);
      visibility.disconnect();
    };
  }, [members.length, reduceMotion]);

  const defaultHeading = (
    <>
      The Senior Strategists
      <span className="block">
        <span className="text-[#fe7304]">Behind Your Growth</span>
      </span>
    </>
  );

  return (
    <section aria-label="Our Team" className="py-[50px] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — badge left, title right (matching Our Services / Our Process) */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-10 mb-10 lg:mb-14">
          <div className="lg:pt-2 shrink-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>{badge}</span>
            </div>
          </div>
          <div className="flex-1 lg:text-right text-center">
            <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight">
              {heading ?? defaultHeading}
            </h2>
            {description && (
              <p className="mt-3.5 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal mx-auto lg:mx-0 lg:ml-auto">
                {description}
              </p>
            )}

            {/* See All — desktop & tablet, links to the dedicated About Us page */}
            {showCta && (
              <div className="mt-5 flex justify-center lg:justify-end">
                <ExpandButton to="/about" variant="orange" size="lg">
                  See All
                </ExpandButton>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop / Tablet — all cards stay inside the site content width.
          lg+ puts all five on one line; smaller screens wrap gracefully. */}
      <div className="hidden sm:block">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5 px-4 sm:px-6 lg:px-8">
          {members.map((m, i) => (
            <TeamCard key={m.id} member={m} index={i} fluid />
          ))}
        </div>
      </div>

      {/* Mobile — centre-snapping carousel with centre-based focus scaling */}
      <div className="relative sm:hidden">
        {/* Subtle swipe hint arrows on left & right edges */}
        <button
          type="button"
          aria-label="Previous team member"
          onClick={() => {
            const scroller = scrollerRef.current;
            if (!scroller) return;
            const { centers } = metricsRef.current;
            const prevIndex = Math.max(0, activeIndex - 1);
            const targetCenter = centers[prevIndex];
            if (targetCenter !== undefined) {
              scroller.scrollTo({
                left: targetCenter - scroller.clientWidth / 2,
                behavior: "smooth",
              });
            }
          }}
          className={`absolute left-1.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-700 shadow-[0_4px_14px_rgba(0,0,0,0.12)] backdrop-blur-xs border border-slate-200/60 transition-opacity duration-200 ${
            activeIndex === 0 ? "opacity-25 pointer-events-none" : "opacity-80 active:scale-95"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          aria-label="Next team member"
          onClick={() => {
            const scroller = scrollerRef.current;
            if (!scroller) return;
            const { centers } = metricsRef.current;
            const nextIndex = Math.min(members.length - 1, activeIndex + 1);
            const targetCenter = centers[nextIndex];
            if (targetCenter !== undefined) {
              scroller.scrollTo({
                left: targetCenter - scroller.clientWidth / 2,
                behavior: "smooth",
              });
            }
          }}
          className={`absolute right-1.5 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-700 shadow-[0_4px_14px_rgba(0,0,0,0.12)] backdrop-blur-xs border border-slate-200/60 transition-opacity duration-200 ${
            activeIndex === members.length - 1
              ? "opacity-25 pointer-events-none"
              : "opacity-80 active:scale-95"
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Scroller with ample vertical padding so the scaled cards (1.05x) and
            their drop shadows never get clipped by the scroll container edge —
            the bottom shadow used to be cut off right above the dots. */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-10 pb-12"
          style={
            {
              // Equal side padding lets the first and last card reach the
              // exact centre of the viewport (card is 285px wide).
              paddingInline: "max(0px, calc(50% - 142.5px))",
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none",
              cursor: "grab",
              msOverflowStyle: "none",
            } as React.CSSProperties
          }
        >
          {members.map((m, i) => (
            <div
              key={m.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="snap-center shrink-0"
              style={{ scrollSnapAlign: "center" }}
            >
              <MobileTeamCard
                member={m}
                index={i}
                scrollX={scrollX}
                metrics={metricsRef}
                layoutVersion={layoutVersion}
              />
            </div>
          ))}
        </div>

        {/* Mobile indicator dots — made 2px bigger (h-2 w-2 = 8px instead of 6px) with clean active expansion */}
        <div className="flex items-center justify-center gap-2 mt-3">
          {members.map((m, i) => (
            <button
              key={m.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => {
                const scroller = scrollerRef.current;
                if (!scroller) return;
                const targetCenter = metricsRef.current.centers[i];
                if (targetCenter !== undefined) {
                  scroller.scrollTo({
                    left: targetCenter - scroller.clientWidth / 2,
                    behavior: "smooth",
                  });
                }
              }}
              className={`rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "h-2 w-5 bg-[#fe7304] shadow-xs"
                  : "h-2 w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamSection;
