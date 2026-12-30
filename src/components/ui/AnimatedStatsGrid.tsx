import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface StatCardData {
  value: string;
  label: string;
  icon: LucideIcon;
  tone: "dark" | "light" | "orange";
  /** Optional small link rendered under the label. */
  link?: { href: string; label: string } | undefined;
}

export interface AnimatedStatsGridProps {
  stats: StatCardData[];
  className?: string;
  /**
   * Render the cards already separated, with no scroll-linked motion. Used when
   * the grid sits inside a hero (e.g. the Services page) where the scroll
   * "join → fan out" animation would never have room to play.
   */
  staticLayout?: boolean;
}

const TONE_STYLES = {
  dark: {
    card: "bg-[#0d1a2b] border border-[#1e2d40] shadow-[0_8px_20px_-6px_rgba(15,23,42,0.28)] hover:border-[#fe7304]/40",
    iconWrap: "bg-white/10 border border-white/10",
    icon: "text-[#fe7304]",
    value: "text-white",
    label: "text-white/70",
  },
  light: {
    card: "bg-[#F8FAFC] border border-slate-200/80 shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] hover:bg-white hover:border-slate-300",
    iconWrap: "bg-white shadow-2xs border border-slate-100",
    icon: "text-slate-900",
    value: "text-slate-900",
    label: "text-slate-500",
  },
  orange: {
    card: "bg-linear-to-br from-[#fff4ec] to-[#ffe3cc] border border-[#fbd0a4] shadow-[0_8px_20px_-6px_rgba(254,115,4,0.15)] hover:border-[#fe7304]/50",
    iconWrap: "bg-[#fe7304]",
    icon: "text-white",
    value: "text-slate-900",
    label: "text-[#b45309]",
  },
} as const;

/**
 * 2x2 metric card grid matching the homepage "About us" section: the four
 * cards start joined as one unified block (reference image) with the orange
 * starburst badge at their intersection, then smoothly fan out into
 * separated cards as the section scrolls into view.
 */
export function AnimatedStatsGrid({
  stats,
  className = "",
  staticLayout = false,
}: AnimatedStatsGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [deviceType, setDeviceType] = useState<"mobile" | "tablet" | "desktop">("desktop");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => {
      const w = window.innerWidth;
      if (w < 640) setDeviceType("mobile");
      else if (w < 1024) setDeviceType("tablet");
      else setDeviceType("desktop");
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const isMobile = deviceType === "mobile";
  const isTablet = deviceType === "tablet";
  const shift = isMobile ? 8 : isTablet ? 11 : 14;

  // Scroll-linked separation: 0 = joined block, 1 = fully separated cards.
  const cardsProgress = useMotionValue(staticLayout ? 1 : 0);
  const smoothCards = useSpring(cardsProgress, { stiffness: 160, damping: 26, mass: 0.4 });

  const c1X = useTransform(smoothCards, (v) => (reduce ? "0px" : `${(1 - v) * shift}px`));
  const c1Y = useTransform(smoothCards, (v) => (reduce ? "0px" : `${(1 - v) * shift}px`));
  const c2X = useTransform(smoothCards, (v) => (reduce ? "0px" : `${-(1 - v) * shift}px`));
  const c2Y = useTransform(smoothCards, (v) => (reduce ? "0px" : `${(1 - v) * shift}px`));
  const c3X = useTransform(smoothCards, (v) => (reduce ? "0px" : `${(1 - v) * shift}px`));
  const c3Y = useTransform(smoothCards, (v) => (reduce ? "0px" : `${-(1 - v) * shift}px`));
  const c4X = useTransform(smoothCards, (v) => (reduce ? "0px" : `${-(1 - v) * shift}px`));
  const c4Y = useTransform(smoothCards, (v) => (reduce ? "0px" : `${-(1 - v) * shift}px`));

  const cardScale = useTransform(smoothCards, [0, 1], reduce ? [1, 1] : [0.98, 1]);

  // Center starburst: small dot while joined, expands & rotates as cards separate.
  const starburstScale = useTransform(
    smoothCards,
    [0, 0.4, 1],
    reduce ? [1, 1, 1] : [0.4, 0.72, 1],
  );
  const starburstOpacity = useTransform(smoothCards, [0, 0.25, 1], [0.6, 0.85, 1]);
  const starburstRotate = useTransform(smoothCards, [0, 1], [-45, 0]);

  useEffect(() => {
    if (staticLayout) {
      cardsProgress.set(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Starts when the cards enter the lower viewport and finishes while
      // they are comfortably in the viewport center.
      const startY = vh * 0.88;
      const endY = vh * (isMobile ? 0.55 : 0.52);
      const raw = (startY - rect.top) / (startY - endY);
      cardsProgress.set(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [cardsProgress, isMobile, staticLayout]);

  const transforms = [
    { x: c1X, y: c1Y, z: 4 },
    { x: c2X, y: c2Y, z: 3 },
    { x: c3X, y: c3Y, z: 2 },
    { x: c4X, y: c4Y, z: 1 },
  ];
  // Safe fallback for any index outside the always-4-item transform list.
  const fallbackTransform = { x: c1X, y: c1Y, z: 4 };

  return (
    <div
      ref={containerRef}
      className={`relative py-2 sm:py-4 flex items-center justify-center ${className}`}
    >
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4.5 relative justify-items-center w-full max-w-[580px]">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const tone = TONE_STYLES[stat.tone];
          const tr = transforms[idx] ?? fallbackTransform;
          return (
            <motion.div
              key={stat.label}
              style={{
                x: tr.x,
                y: tr.y,
                scale: cardScale,
                zIndex: tr.z,
                willChange: "transform",
              }}
              className={`w-full sm:w-[260px] lg:w-[280px] max-w-[280px] h-[175px] sm:h-[200px] lg:h-[220px] rounded-2xl p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between transition-colors ${tone.card}`}
            >
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center mb-1 sm:mb-2 ${tone.iconWrap}`}
              >
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${tone.icon}`} />
              </div>
              <div>
                <div
                  className={`font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl tracking-tight ${tone.value}`}
                >
                  {stat.value}
                </div>
                <div
                  className={`font-body text-xs sm:text-sm font-medium mt-0.5 sm:mt-1 ${tone.label}`}
                >
                  {stat.label}
                </div>
                {stat.link && (
                  <a
                    href={stat.link.href}
                    className={`mt-1 inline-block font-body text-xs font-semibold hover:underline ${tone.label}`}
                  >
                    {stat.link.label}
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}

        {/* Center starburst badge positioned at the intersection of the cards */}
        <motion.div
          style={{
            scale: starburstScale,
            opacity: starburstOpacity,
            rotate: starburstRotate,
            zIndex: 10,
            willChange: "transform",
          }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-[54px] h-[54px] sm:w-[78px] sm:h-[78px] rounded-full bg-white border border-slate-200/90 shadow-[0_14px_35px_-6px_rgba(254,72,0,0.28)] flex items-center justify-center ring-4 sm:ring-6 ring-white">
            <svg
              viewBox="0 0 24 24"
              className="w-7 h-7 sm:w-10 sm:h-10 text-[#fe4800] fill-current"
              aria-hidden="true"
            >
              <path d="M12 2.5L13.7 8.1L19.3 6.8L15.8 11.2L20.8 14.5L15 15.2L16.2 21L12 16.8L7.8 21L9 15.2L3.2 14.5L8.2 11.2L4.7 6.8L10.3 8.1L12 2.5Z" />
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default AnimatedStatsGrid;
