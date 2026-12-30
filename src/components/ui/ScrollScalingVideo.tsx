import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Play, X, Users, Briefcase, Trophy, Award } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";

export interface ScrollScalingVideoProps {
  /** Eyebrow label in pill badge above heading. Default: "About us" */
  badge?: string;
  /** Main heading matching the reference design. Default: "PreJoy Digital Creates Impactful Digital Strategies For Growth" */
  heading?: string;
  /** Subtitle description matching the reference design. */
  description?: string;
  /** Button text. Default: "About Our Story" */
  buttonText?: string;
  /** Button link target. Default: "/about" */
  buttonTo?: string;
  /** Poster image shown in the video card. */
  poster?: string;
  /** Optional playable video source. */
  src?: string;
  /** Optional YouTube share URL (youtu.be/... or watch?v=...) rendered as a
   *  lazy-loaded iframe: the poster thumbnail + play button are shown first,
   *  and the embed loads on click with autoplay. */
  youtubeUrl?: string;
  /** Eyebrow inside the video card overlay. */
  videoEyebrow?: string;
  eyebrow?: string;
  /** Title inside the video card overlay. */
  videoTitle?: string;
  title?: string;
  className?: string;
  /**
   * When true the showreel video block is not rendered (the About Us story and
   * metric cards still show). The video markup stays in this file so the
   * section can be switched back on with a single prop.
   */
  hideVideo?: boolean;
}

export function ScrollScalingVideo({
  badge = "About us",
  heading = "PreJoy Digital Creates Impactful Digital Strategies For Growth",
  description = "We're not just another marketing agency. Our strategists, creatives, and tech experts help businesses grow with data-driven insights and bold creativity.",
  buttonText = "About Our Story",
  buttonTo = "/about",
  poster = "https://vibe.filesafe.space/1796209961695962684/assets/75fd9c02-e8c4-4e5b-9947-11e83eda68cb.jpg",
  src,
  youtubeUrl,
  videoEyebrow,
  eyebrow = "Agency Showreel",
  videoTitle,
  title = "Watch how we engineer predictable growth",
  className = "",
  hideVideo = false,
}: ScrollScalingVideoProps) {
  const resolvedEyebrow = videoEyebrow || eyebrow;
  const resolvedTitle = videoTitle || title;

  const sectionRef = useRef<HTMLDivElement>(null);
  const videoCardRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [youtubeStarted, setYoutubeStarted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const reduce = useReducedMotion();
  const [deviceType, setDeviceType] = useState<"mobile" | "tablet" | "desktop">("desktop");

  // Measured base (final) dimensions of the video card — the wrapper doesn't
  // scale (only the inner motion.div does), so these reflect the full content
  // width and final height used to compute the non-uniform start scale.
  const baseWRef = useRef(1024);
  const baseHRef = useRef(670);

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

  // Keep baseW/baseH in sync with the real rendered size across breakpoints.
  useEffect(() => {
    const el = videoCardRef.current;
    if (!el) return;
    const measure = () => {
      baseWRef.current = el.offsetWidth;
      baseHRef.current = el.offsetHeight;
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const isMobile = deviceType === "mobile";
  const isTablet = deviceType === "tablet";

  // Extract the YouTube video id (supports youtu.be/<id> and ?v=<id> / &embed).
  const youtubeId = youtubeUrl
    ? youtubeUrl.match(/(?:youtu\.be\/|v=|embed\/)([A-Za-z0-9_-]{6,})/)?.[1]
    : undefined;
  const youtubeEmbedUrl = youtubeId
    ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`
    : undefined;

  // 1. Video Scaling Motion:
  // Starts scaling when video top is at 95% of viewport height
  // Reaches full content-width scale (1.0) quickly when top reaches 45% of viewport height
  const videoProgress = useMotionValue(0);
  const smoothVideo = useSpring(
    videoProgress,
    isMobile
      ? { stiffness: 140, damping: 40, mass: 0.5 }
      : { stiffness: 180, damping: 24, mass: 0.5 },
  );
  // Non-uniform scroll scale: starts at 650px wide × 350px tall (centered),
  // grows to full content width × 670px tall. Reads live base dims from refs
  // so resize/breakpoint changes never go stale.
  const videoScaleX = useTransform(smoothVideo, (v) => {
    if (reduce) return 1;
    const start = Math.min(650 / baseWRef.current, 1);
    return start + v * (1 - start);
  });
  const videoScaleY = useTransform(smoothVideo, (v) => {
    if (reduce) return 1;
    const start = Math.min(350 / baseHRef.current, 1);
    return start + v * (1 - start);
  });
  const videoRadius = useTransform(smoothVideo, [0, 1], isMobile ? [12, 12] : [28, 12]);
  const videoYLift = useTransform(smoothVideo, [0, 1], reduce || isMobile ? [0, 0] : [24, 0]);

  // 2. Metric Cards Separation Motion:
  // In the beginning, all 4 cards sit together forming one unified 2x2 block
  // (matching the reference image), with the orange starburst in the center.
  // As the user scrolls into the section, they smoothly fan out into separated cards.
  // The animation finishes comfortably while the cards are in the viewport center,
  // well before the user finishes scrolling past the section.
  const cardsProgress = useMotionValue(0);
  const smoothCards = useSpring(cardsProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.4,
  });

  // Dynamic shift offset: brings cards together at progress 0, separates to 0px at progress 1.
  // On mobile gap is ~12px (shift 8px each); on tablet gap is ~16px (shift 11px); on desktop shift 14px.
  const c1X = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${(1 - v) * shift}px`;
  });
  const c1Y = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${(1 - v) * shift}px`;
  });

  const c2X = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${-(1 - v) * shift}px`;
  });
  const c2Y = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${(1 - v) * shift}px`;
  });

  const c3X = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${(1 - v) * shift}px`;
  });
  const c3Y = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${-(1 - v) * shift}px`;
  });

  const c4X = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${-(1 - v) * shift}px`;
  });
  const c4Y = useTransform(smoothCards, (v) => {
    if (reduce) return "0px";
    const shift = isMobile ? 8 : isTablet ? 11 : 14;
    return `${-(1 - v) * shift}px`;
  });

  const cardScale = useTransform(smoothCards, [0, 1], reduce ? [1, 1] : [0.98, 1]);

  // Center Starburst Badge: smaller neat dot at center when cards are together, expands & rotates as cards separate
  const starburstScale = useTransform(
    smoothCards,
    [0, 0.4, 1],
    reduce ? [1, 1, 1] : [0.4, 0.72, 1],
  );
  const starburstOpacity = useTransform(smoothCards, [0, 0.25, 1], [0.6, 0.85, 1]);
  const starburstRotate = useTransform(smoothCards, [0, 1], [-45, 0]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const vh = window.innerHeight;

      // Update Video Scaling Progress
      const videoEl = videoCardRef.current;
      if (videoEl) {
        const rect = videoEl.getBoundingClientRect();
        const startY = vh * 0.95;
        const endY = vh * 0.45;
        const raw = (startY - rect.top) / (startY - endY);
        videoProgress.set(Math.max(0, Math.min(1, raw)));
      }

      // Update Cards Separation Progress
      // Starts as soon as cards enter lower viewport (88% of vh) and finishes
      // comfortably when cards reach center of viewport (52% on desktop, 55% on mobile/tablet).
      // This guarantees the animation finishes while the cards are fully in the viewport!
      const cardsEl = cardsContainerRef.current;
      if (cardsEl) {
        const rect = cardsEl.getBoundingClientRect();
        const startY = vh * 0.88;
        const endY = vh * (isMobile ? 0.55 : 0.52);
        const raw = (startY - rect.top) / (startY - endY);
        cardsProgress.set(Math.max(0, Math.min(1, raw)));
      }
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
  }, [videoProgress, cardsProgress, isMobile]);

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v || !src) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-white pt-0 pb-[50px] ${className}`}
      aria-label={heading}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* 1. Video Section on TOP (Scales up to the full content width)   */}
        {/* ============================================================== */}
        {/* Showreel video block — kept here so it can be switched back on with
            the `hideVideo` prop. */}
        {!hideVideo && (
          <div ref={videoCardRef} className="w-full mb-14 sm:mb-18 lg:mb-20">
            <motion.div
              style={{
                scaleX: videoScaleX,
                scaleY: videoScaleY,
                borderRadius: videoRadius,
                y: videoYLift,
                willChange: "transform",
              }}
              className="relative mx-auto w-full h-[400px] sm:h-[520px] md:h-[600px] lg:h-[670px] overflow-hidden border border-slate-200/80 bg-slate-900 shadow-[0_40px_90px_-30px_rgba(15,23,42,0.32)]"
            >
              {src ? (
                <video
                  ref={videoRef}
                  src={src}
                  poster={poster}
                  className="h-full w-full object-cover"
                  playsInline
                  controls={playing}
                  onClick={handlePlay}
                />
              ) : youtubeEmbedUrl ? (
                youtubeStarted ? (
                  <iframe
                    src={youtubeEmbedUrl}
                    title={resolvedTitle}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <div className="relative h-full w-full">
                    {poster ? (
                      <img
                        src={poster}
                        alt={resolvedTitle}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="h-full w-full bg-linear-to-br from-slate-900 via-indigo-950 to-blue-900" />
                    )}

                    {/* Readability gradient for caption */}
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                    {/* Play button affordance — loads the YouTube embed on click */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(true);
                        setYoutubeStarted(true);
                      }}
                      aria-label={`Play ${resolvedTitle}`}
                      className="group absolute inset-0 flex items-center justify-center focus:outline-none cursor-pointer"
                    >
                      <span className="flex h-16 w-16 sm:h-22 sm:w-22 items-center justify-center rounded-full bg-white/90 shadow-[0_16px_36px_-8px_rgba(15,23,42,0.5)] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                        <Play
                          className="h-7 w-7 sm:h-10 sm:w-10 translate-x-0.5 text-slate-900"
                          fill="currentColor"
                        />
                      </span>
                    </button>

                    {/* Video Caption */}
                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                      <span className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-white/80">
                        {resolvedEyebrow}
                      </span>
                      <h3 className="mt-1 font-heading font-extrabold text-lg sm:text-2xl lg:text-3xl text-white">
                        {resolvedTitle}
                      </h3>
                    </div>
                  </div>
                )
              ) : (
                <div className="relative h-full w-full">
                  {poster ? (
                    <img
                      src={poster}
                      alt={resolvedTitle}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full bg-linear-to-br from-slate-900 via-indigo-950 to-blue-900" />
                  )}

                  {/* Readability gradient for caption */}
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                  {/* Play button affordance */}
                  <button
                    type="button"
                    onClick={handlePlay}
                    aria-label={`Play ${resolvedTitle}`}
                    className="group absolute inset-0 flex items-center justify-center focus:outline-none cursor-pointer"
                  >
                    <span className="flex h-16 w-16 sm:h-22 sm:w-22 items-center justify-center rounded-full bg-white/90 shadow-[0_16px_36px_-8px_rgba(15,23,42,0.5)] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                      <Play
                        className="h-7 w-7 sm:h-10 sm:w-10 translate-x-0.5 text-slate-900"
                        fill="currentColor"
                      />
                    </span>
                  </button>

                  {/* Video Caption */}
                  <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                    <span className="text-[11px] sm:text-xs font-heading font-bold uppercase tracking-wider text-white/80">
                      {resolvedEyebrow}
                    </span>
                    <h3 className="mt-1 font-heading font-extrabold text-lg sm:text-2xl lg:text-3xl text-white">
                      {resolvedTitle}
                    </h3>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* ============================================================== */}
        {/* 2. About Us Story & Metric Grid with Scroll Separation Effect  */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Section Header matching Our Services design + Button */}
          <div className="lg:col-span-6 xl:col-span-6 text-center lg:text-left">
            {/* Pill Badge with Orange Dot (centered on mobile, left on desktop) */}
            <div className="flex justify-center lg:justify-start mb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>{badge}</span>
              </div>
            </div>

            {/* Main Heading in Manrope font — 600 weight, forced 3-line break */}
            <h2 className="font-heading font-semibold text-[26px] sm:text-4xl lg:text-[44px] leading-[1.14] text-slate-900 tracking-tight">
              {(() => {
                const words = heading.split(" ");
                const third = Math.ceil(words.length / 3);
                const lines = [
                  words.slice(0, third).join(" "),
                  words.slice(third, third * 2).join(" "),
                  words.slice(third * 2).join(" "),
                ];
                return lines.map((line, i) => (
                  <span key={i} className="block">
                    {/* Two-tone title: last line carries the brand orange accent */}
                    {i === lines.length - 1 ? <span className="text-[#fe7304]">{line}</span> : line}
                  </span>
                ));
              })()}
            </h2>

            {/* Subtitle in Poppins font */}
            <p className="mt-4 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal mx-auto lg:mx-0">
              {description}
            </p>

            {/* Button with Arrow Box Expansion (centered on mobile, left on desktop) */}
            <div className="mt-6 sm:mt-8 flex justify-center lg:justify-start">
              <ExpandButton to={buttonTo} variant="orange" size="lg">
                {buttonText}
              </ExpandButton>
            </div>
          </div>

          {/* Right Column: 4 Metric Cards with Scroll Separation Effect */}
          <div
            ref={cardsContainerRef}
            className="lg:col-span-6 xl:col-span-6 relative py-2 sm:py-4 flex items-center justify-center"
          >
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4.5 relative justify-items-center w-full max-w-[580px]">
              {/* Card 1: Happy Clients (Top-Left) */}
              <motion.div
                style={{
                  x: c1X,
                  y: c1Y,
                  scale: cardScale,
                  zIndex: 4,
                  willChange: "transform",
                }}
                className="w-full sm:w-[260px] lg:w-[280px] max-w-[280px] h-[175px] sm:h-[200px] lg:h-[220px] rounded-2xl bg-[#0d1a2b] border border-[#1e2d40] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between shadow-[0_8px_20px_-6px_rgba(15,23,42,0.28)] transition-colors hover:border-[#fe7304]/40"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center mb-1 sm:mb-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#fe7304]" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                    5
                  </div>
                  <div className="font-body text-white/70 text-xs sm:text-sm font-medium mt-0.5 sm:mt-1">
                    Specialists On Your Account
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Released Projects (Top-Right) */}
              <motion.div
                style={{
                  x: c2X,
                  y: c2Y,
                  scale: cardScale,
                  zIndex: 3,
                  willChange: "transform",
                }}
                className="w-full sm:w-[260px] lg:w-[280px] max-w-[280px] h-[175px] sm:h-[200px] lg:h-[220px] rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between shadow-[0_8px_20px_-6px_rgba(15,23,42,0.08)] transition-colors hover:bg-white hover:border-slate-300"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-2xs border border-slate-100 flex items-center justify-center text-slate-900 mb-1 sm:mb-2">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-slate-900" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                    500+
                  </div>
                  <div className="font-body text-slate-500 text-xs sm:text-sm font-medium mt-0.5 sm:mt-1">
                    Client Projects Completed
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Awards & Recognitions (Bottom-Left) */}
              <motion.div
                style={{
                  x: c3X,
                  y: c3Y,
                  scale: cardScale,
                  zIndex: 2,
                  willChange: "transform",
                }}
                className="w-full sm:w-[260px] lg:w-[280px] max-w-[280px] h-[175px] sm:h-[200px] lg:h-[220px] rounded-2xl bg-linear-to-br from-[#fff4ec] to-[#ffe3cc] border border-[#fbd0a4] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between shadow-[0_8px_20px_-6px_rgba(254,115,4,0.15)] transition-colors hover:border-[#fe7304]/50"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#fe7304] flex items-center justify-center mb-1 sm:mb-2">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-2xl sm:text-3xl lg:text-4xl text-slate-900 tracking-tight">
                    90%
                  </div>
                  <div className="font-body text-[#b45309] text-xs sm:text-sm font-medium mt-0.5 sm:mt-1">
                    Five-Star Reviews
                  </div>
                </div>
              </motion.div>

              {/* Card 4: Years of Experience (Bottom-Right) */}
              <motion.div
                style={{
                  x: c4X,
                  y: c4Y,
                  scale: cardScale,
                  zIndex: 1,
                  willChange: "transform",
                }}
                className="w-full sm:w-[260px] lg:w-[280px] max-w-[280px] h-[175px] sm:h-[200px] lg:h-[220px] rounded-2xl bg-[#0d1a2b] border border-[#1e2d40] p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between shadow-[0_8px_20px_-6px_rgba(15,23,42,0.28)] transition-colors hover:border-[#fe7304]/40"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center mb-1 sm:mb-2">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#fe7304]" />
                </div>
                <div>
                  <div className="font-heading font-semibold text-base sm:text-2xl lg:text-[28px] text-white tracking-tight">
                    Meta + Google
                  </div>
                  <div className="font-body text-white/70 text-xs sm:text-sm font-medium mt-0.5 sm:mt-1">
                    Ads, Tracking &amp; Landing Pages
                  </div>
                </div>
              </motion.div>

              {/* Center Starburst Badge positioned at the intersection */}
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
        </div>
      </div>

      {/* Video Popup Modal with background blur */}
      <AnimatePresence>
        {isModalOpen && youtubeEmbedUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-4xl rounded-[22px] overflow-hidden bg-slate-950 border border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close video"
                className="group absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/20 transition-all hover:bg-white hover:text-slate-900 focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-16/9 w-full bg-black">
                <iframe
                  src={youtubeEmbedUrl}
                  title={resolvedTitle}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ScrollScalingVideo;
