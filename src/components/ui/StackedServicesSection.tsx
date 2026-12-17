import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export interface StackedServiceItem {
  id: string;
  title: string;
  image: string;
  link: string;
}

const BRANDING_SERVICE: StackedServiceItem = {
  id: "branding",
  title: "Branding",
  image:
    "https://vibe.filesafe.space/1796209961695962684/attachments/e5241ba2-7d16-4c7c-b9fc-070f6d7f34b8.png",
  link: "/services",
};

const DEVELOPMENT_SERVICE: StackedServiceItem = {
  id: "development",
  title: "Development",
  image:
    "https://vibe.filesafe.space/1796209961695962684/assets/53dfdd0e-4143-4141-999e-9bef6f9e3878.jpg",
  link: "/services",
};

const MARKETING_SERVICE: StackedServiceItem = {
  id: "marketing",
  title: "Marketing",
  image:
    "https://vibe.filesafe.space/1796209961695962684/assets/b62bc901-6293-4ce5-8de1-79c9f4f04521.jpg",
  link: "/services",
};

const PRODUCT_DESIGN_SERVICE: StackedServiceItem = {
  id: "product-design",
  title: "Product Design",
  image:
    "https://vibe.filesafe.space/1796209961695962684/assets/740aa5a0-3297-4593-8438-a41b60e37580.jpg",
  link: "/services",
};

const SERVICES: StackedServiceItem[] = [
  BRANDING_SERVICE,
  DEVELOPMENT_SERVICE,
  MARKETING_SERVICE,
  PRODUCT_DESIGN_SERVICE,
];

// ── Scroll segment boundaries ──
// [0, TITLE_END]   → title settles to center-behind cards
// [TITLE_END, S1]  → Card 1 slides up from below & lands on stack
// [S1, S2]         → Card 2 slides up from below & lands on stack
// [S2, S3]         → Card 3 slides up from below & lands on stack
// [S3, 1]          → lock releases, next section scrolls in
const TITLE_END = 0.1;
const S1 = 0.35;
const S2 = 0.6;
const S3 = 0.85;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

interface ServiceCardProps {
  service: StackedServiceItem;
  index: number;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  zIndex: number;
}

/**
 * Individual Service Card — hooks never called in a loop.
 * Only animates GPU-composited y & scale for 60fps mobile scrolling.
 */
function ServiceCard({ service, index, y, scale, zIndex }: ServiceCardProps) {
  return (
    <motion.div
      style={{
        y,
        scale,
        zIndex,
        transformOrigin: "top center",
        willChange: "transform",
      }}
      className="absolute inset-0 w-full h-full rounded-[24px] overflow-hidden bg-neutral-950 border border-white/20 select-none"
    >
      {/* Full-bleed studio photograph */}
      <img
        src={service.image}
        alt={service.title}
        loading={index === 0 ? "eager" : "lazy"}
        draggable={false}
        className="w-full h-full object-cover select-none pointer-events-none"
      />

      {/* Bottom dark gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      {/* Bottom content: title + translucent circular arrow */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 lg:p-9 flex items-end justify-between gap-4 z-10">
        <h3 className="font-heading font-bold text-xl sm:text-2xl lg:text-[32px] text-white tracking-tight drop-shadow-sm">
          {service.title}
        </h3>
        <Link
          to={"/services" as any}
          aria-label={`Explore ${service.title}`}
          className="group shrink-0 w-[44px] h-[44px] flex items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-md text-white transition-all duration-200 hover:bg-white/25 hover:scale-105 active:scale-95"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function StackedServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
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

  // Card height + generous vertical queue gap (cards wait below the stage)
  const cardH = isMobile ? 340 : deviceType === "tablet" ? 430 : 520;
  const gap = isMobile ? 48 : 72;
  const startOffset = cardH + gap; // waiting position — below the visible stage
  const step = isMobile ? 12 : 16; // stacked top-rim offset per card
  const titleStart = isMobile ? -130 : -200; // heading starts above center

  // Track scroll progress across the outer runway
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll progression with spring for fluid touch scrolling
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.35,
  });

  // ── Title: starts above, settles to center-behind cards over [0, TITLE_END] ──
  const headingY = useTransform(smoothProgress, (p): number => {
    if (p >= TITLE_END) return 0;
    return titleStart * (1 - easeOutCubic(p / TITLE_END));
  });

  // ── Card 0 (Branding): base card, always at y = 0 ──
  // Scales down as more cards stack on top of it.
  const c0Y = useTransform(smoothProgress, (): number => 0);
  const c0Scale = useTransform(smoothProgress, (p): number => {
    if (p >= S3) return 0.91;
    if (p >= S2) return 0.94;
    if (p >= S1) return 0.97;
    return 1;
  });

  // ── Card 1 (Development): slides from below to step*1 over [TITLE_END, S1] ──
  const c1Y = useTransform(smoothProgress, (p): number => {
    if (p >= S1) return step * 1;
    if (p < TITLE_END) return startOffset;
    const t = easeOutCubic((p - TITLE_END) / (S1 - TITLE_END));
    return startOffset * (1 - t) + step * 1 * t;
  });
  const c1Scale = useTransform(smoothProgress, (p): number => {
    if (p >= S3) return 0.94;
    if (p >= S2) return 0.97;
    return 1;
  });

  // ── Card 2 (Marketing): slides from below to step*2 over [S1, S2] ──
  const c2Y = useTransform(smoothProgress, (p): number => {
    if (p >= S2) return step * 2;
    if (p < S1) return startOffset;
    const t = easeOutCubic((p - S1) / (S2 - S1));
    return startOffset * (1 - t) + step * 2 * t;
  });
  const c2Scale = useTransform(smoothProgress, (p): number => {
    if (p >= S3) return 0.97;
    return 1;
  });

  // ── Card 3 (Product Design): slides from below to step*3 over [S2, S3] ──
  const c3Y = useTransform(smoothProgress, (p): number => {
    if (p >= S3) return step * 3;
    if (p < S2) return startOffset;
    const t = easeOutCubic((p - S2) / (S3 - S2));
    return startOffset * (1 - t) + step * 3 * t;
  });
  const c3Scale = useTransform(smoothProgress, (): number => 1);

  // Center the stacked deck visually (shift up by half the total stack offset)
  const deckCenterY = -((SERVICES.length - 1) * step) / 2;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[360vh] md:h-[420vh] bg-[#f5f5f7]"
      aria-label="Our Services - Stacked Showcase"
    >
      {/* ── Sticky Viewport Stage (overflow-hidden hides waiting cards) ── */}
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        {/* Giant background heading — centered behind cards on all devices */}
        <motion.div
          style={{ y: headingY, willChange: "transform" }}
          className="absolute z-[1] pointer-events-none select-none text-center w-full px-2"
        >
          <h2
            style={{
              fontSize: "clamp(2.5rem, 11vw, 10.5rem)",
              backgroundImage: "linear-gradient(180deg, #9a9da3 0%, #c7c9ce 65%, #e6e7ea 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
            className="font-heading font-bold uppercase tracking-[-0.03em] leading-none whitespace-nowrap bg-clip-text text-transparent"
          >
            OUR SERVICES
          </h2>
        </motion.div>

        {/* ── Card Stage (800px × 520px desktop, full-width mobile) ── */}
        <motion.div
          style={{ y: deckCenterY, willChange: "transform" }}
          className="relative z-10 w-[calc(100vw-32px)] max-w-[800px] h-[340px] sm:h-[430px] lg:h-[520px]"
        >
          {/* Card 0: Branding — base, visible first centered over OUR SERVICES */}
          <ServiceCard service={BRANDING_SERVICE} index={0} y={c0Y} scale={c0Scale} zIndex={1} />
          {/* Card 1: Development — waits below, slides up to overlay Branding */}
          <ServiceCard service={DEVELOPMENT_SERVICE} index={1} y={c1Y} scale={c1Scale} zIndex={2} />
          {/* Card 2: Marketing — waits below, slides up to overlay Development */}
          <ServiceCard service={MARKETING_SERVICE} index={2} y={c2Y} scale={c2Scale} zIndex={3} />
          {/* Card 3: Product Design — final top card, slides up last */}
          <ServiceCard
            service={PRODUCT_DESIGN_SERVICE}
            index={3}
            y={c3Y}
            scale={c3Scale}
            zIndex={4}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default StackedServicesSection;
