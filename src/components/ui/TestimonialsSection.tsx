import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Check } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { setVideoModalActive, useVideoModalActive } from "@/lib/video-modal-state";
import { ReviewCard, StarRow } from "@/components/ui/ReviewCard";
import type { TextReview } from "@/components/ui/ReviewCard";

export type { TextReview };

export interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  poster: string;
  youtubeId: string;
  hasPlayButton?: boolean;
  orangeGlowPosition?: "top" | "bottom" | "none";
}

const TEXT_REVIEWS: TextReview[] = [
  {
    id: "deremiah-cpe",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "5.0",
    stars: 5,
    quote:
      "As an Award-Winning Customer Passion Evangelist, I’ve rarely seen such attention to detail, dedication, and love for the work. He optimized our ads to scale efficiently at the lowest cost, with excellent communication throughout. Truly exceptional service!",
    author: "Deremiah *CPE",
    role: "Award-Winning Customer Passion Evangelist",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797450321/Deremiah_CPE.webp",
  },
  {
    id: "caral-richard",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "4.5",
    stars: 4.5,
    quote:
      "Pretom Sarkar is very knowledgeable about Facebook Ads. The campaign was built quickly and produced 3 leads within the first 24 hours. Thanks to the agency PreJoy Digital and their members!",
    author: "Caral Richard",
    role: "Verified Client",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797450321/CARAL_RICHARD.webp",
  },
  {
    id: "sherry-robinson",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "4.9",
    stars: 4.9,
    quote:
      "Pretom is very professional. He knows what he’s doing, is very calm, and so nice. I highly recommend him to anybody.",
    author: "Sherry Robinson",
    role: "Verified Client",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797450321/Sherry_Robinson.webp",
  },
  {
    id: "timedy-macadams",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "5.0",
    stars: 5,
    quote:
      "Fantastic work! The campaign was set up professionally with the right audience targeting and optimization. I saw a noticeable increase in sales. Thanks again to the agency PreJoy Digital!",
    author: "Timedy Macadams",
    role: "Repair Wizards",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797451007/timedy.jpg",
  },
  {
    id: "michael-anderson",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "4.5",
    stars: 4.5,
    quote:
      "PreJoy Digital did an excellent job with our website and digital marketing. Their team was professional, creative, and really understood our business needs. Highly recommended for anyone looking to grow their online presence!",
    author: "Michael Anderson",
    role: "USA",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797528969/Michael_Anderson_USA.jpg",
  },
  {
    id: "fritz-bosqute",
    company: "Fiverr",
    companyIcon: "fiverr",
    rating: "4.9",
    stars: 4.9,
    quote:
      "Working with PreJoy Digital was a great experience! Very professional and result-driven service. They have made my business profitable.",
    author: "Fritz Bosqute",
    role: "Owner, Heritage International LTD",
    avatar: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797528850/Fritz_Bosqute.webp",
    avatarPosition: "top",
  },
];

/**
 * Real client video reviews (YouTube Shorts).
 * Posters are the portrait thumbnails YouTube serves for each short, so the
 * card frame shows the real video instead of a placeholder image.
 */
const VIDEO_REVIEWS: VideoTestimonial[] = [
  {
    id: "v-short-1",
    name: "Client Review",
    role: "Verified Client",
    poster: "https://i.ytimg.com/vi/hVJBzrNLkLc/oar2.jpg",
    youtubeId: "hVJBzrNLkLc",
    hasPlayButton: true,
    orangeGlowPosition: "top",
  },
  {
    id: "v-short-2",
    name: "Client Review",
    role: "Verified Client",
    poster: "https://i.ytimg.com/vi/D-vVXSsS3sg/oar2.jpg",
    youtubeId: "D-vVXSsS3sg",
    hasPlayButton: true,
    orangeGlowPosition: "none",
  },
  {
    id: "v-short-3",
    name: "Client Review",
    role: "Verified Client",
    poster: "https://i.ytimg.com/vi/AW8kbBt1rAo/oar2.jpg",
    youtubeId: "AW8kbBt1rAo",
    hasPlayButton: true,
    orangeGlowPosition: "bottom",
  },
  {
    id: "v-short-4",
    name: "Client Review",
    role: "Verified Client",
    poster: "https://i.ytimg.com/vi/il4TJ_jGcwU/oar2.jpg",
    youtubeId: "il4TJ_jGcwU",
    hasPlayButton: true,
    orangeGlowPosition: "none",
  },
];

// Left column scrolls down, right column scrolls up — same four real reviews,
// offset so the two columns never show the same short side by side.
const VIDEO_COL_LEFT: VideoTestimonial[] = VIDEO_REVIEWS;
const VIDEO_COL_RIGHT: VideoTestimonial[] = [...VIDEO_REVIEWS].reverse();

function VideoPortraitCard({ item, onClick }: { item: VideoTestimonial; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group relative w-full aspect-[3/4] cursor-pointer overflow-hidden rounded-[20px] sm:rounded-[22px] bg-slate-900 border border-slate-200/50 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.18)] transition-transform duration-300 ease-out hover:scale-[1.02]"
    >
      <img
        src={item.poster}
        alt={item.name}
        loading="lazy"
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Top warm orange glow highlight */}
      {item.orangeGlowPosition === "top" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-[#fe7304]/80 via-[#fe7304]/30 to-transparent mix-blend-screen"
        />
      )}

      {/* Bottom warm orange glow highlight */}
      {item.orangeGlowPosition === "bottom" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-[#fe7304]/80 via-[#fe7304]/30 to-transparent mix-blend-screen"
        />
      )}

      {/* Gentle dark gradient vignette */}
      <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />

      {/* Play button affordance */}
      {item.hasPlayButton && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-black/60 sm:bg-black/70 backdrop-blur-md text-white border border-white/20 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.4)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#fe7304]">
            <Play className="h-5 w-5 sm:h-5.5 sm:w-5.5 translate-x-0.5" fill="currentColor" />
          </span>
        </div>
      )}

      {/* Subtitle / client info on hover or clean bottom badge */}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
        <div className="rounded-[10px] bg-black/60 px-3 py-1.5 backdrop-blur-md">
          <p className="font-heading text-xs font-semibold text-white truncate">{item.name}</p>
          <p className="font-body text-[11px] text-white/75 truncate">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Vertical marquee column that moves continuously in either "up" or "down" direction.
 * Uses requestAnimationFrame with translate3d and modulo wrapping for 60fps smoothness.
 * Pauses on hover and when offscreen.
 */
interface VerticalMarqueeColumnProps {
  items: VideoTestimonial[];
  direction: "up" | "down";
  speed?: number;
  paused?: boolean;
  onSelectVideo: (item: VideoTestimonial) => void;
}

function VerticalMarqueeColumn({
  items,
  direction,
  speed = 34,
  paused = false,
  onSelectVideo,
}: VerticalMarqueeColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const singleSetHeightRef = useRef(0);
  // Read by the rAF loop without re-subscribing. When a video modal is open the
  // columns stop writing transforms so the video keeps the whole frame budget.
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Replicate 3 full sets so there's never an empty gap when wrapping
  const repeated = useMemo(() => [...items, ...items, ...items], [items]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const measure = () => {
      const totalH = el.scrollHeight;
      singleSetHeightRef.current = totalH / 3;
    };
    measure();

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisibleRef.current = entry?.isIntersecting ?? true;
            },
            { threshold: 0.05 },
          )
        : null;

    if (containerRef.current) {
      io?.observe(containerRef.current);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isVisibleRef.current || isHoveredRef.current || pausedRef.current) return;

      const setH = singleSetHeightRef.current;
      if (setH <= 0) return;

      if (direction === "up") {
        // Right side: moving up
        offsetRef.current -= speed * dt;
        if (offsetRef.current <= -setH) {
          offsetRef.current += setH;
        }
      } else {
        // Left side: moving down
        offsetRef.current += speed * dt;
        if (offsetRef.current >= 0) {
          offsetRef.current -= setH;
        }
      }

      el.style.transform = `translate3d(0, ${offsetRef.current.toFixed(2)}px, 0)`;
    };

    // If direction is down, initialize offset at -setH so movement is immediate and continuous
    requestAnimationFrame(() => {
      if (direction === "down" && singleSetHeightRef.current > 0 && offsetRef.current === 0) {
        offsetRef.current = -singleSetHeightRef.current;
      }
    });

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [direction, speed, items.length]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative h-full overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex flex-col gap-3 sm:gap-4 will-change-transform"
        style={{
          transform: "translate3d(0, 0, 0)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      >
        {repeated.map((item, idx) => (
          <VideoPortraitCard
            key={`${item.id}-${idx}`}
            item={item}
            onClick={() => onSelectVideo(item)}
          />
        ))}
      </div>
    </div>
  );
}

export interface TestimonialsSectionProps {
  badge?: string;
  heading?: React.ReactNode;
  description?: string;
}

export function TestimonialsSection({
  badge = "Client Stories",
  heading,
  description,
}: TestimonialsSectionProps = {}) {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
  const videoModalOpen = useVideoModalActive();

  // Opening a review pauses every background animation (marquee rAF loops, CSS
  // marquees, Lenis smooth scroll) so playback stays smooth instead of stuttering.
  const openVideo = (item: VideoTestimonial) => {
    setActiveVideo(item);
    setVideoModalActive(true);
  };

  const closeVideo = () => {
    setActiveVideo(null);
    setVideoModalActive(false);
  };

  // Never leave the page frozen if this section unmounts with a modal open.
  useEffect(() => () => setVideoModalActive(false), []);

  const embedUrl = activeVideo?.youtubeId
    ? `https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`
    : undefined;

  return (
    <section
      aria-label="Client testimonials"
      className="py-[60px] lg:py-[80px] bg-white border-t border-slate-100 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid: Left side content & 2x2 cards, Right side 2-column counter-scrolling video gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* ========================================================= */}
          {/* LEFT COLUMN: Header + 2x2 Reviews Grid + Bottom CTA       */}
          {/* (Exact match to reference image)                         */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Header */}
            <div className="mb-7 sm:mb-9 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-4">
                <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
                <span>{badge}</span>
              </div>

              <h2 className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight">
                {heading ?? (
                  <>
                    Real Growth, <span className="text-[#fe7304]">In Their Own Words</span>
                  </>
                )}
              </h2>

              <p className="mt-3.5 font-body text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-normal mx-auto lg:mx-0">
                {description ??
                  "Hear directly from founders and growth leaders who partnered with PreJoy Digital to engineer measurable, compounding revenue."}
              </p>
            </div>

            {/* 2x2 Text Review Cards Grid (exact match to user reference image, 8px outer card padding) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 items-stretch gap-4 sm:gap-5">
              {TEXT_REVIEWS.map((review, i) => (
                <ReviewCard key={review.id} review={review} index={i} />
              ))}
            </div>

            {/* Rating row + Become a Success Story button placed at the BOTTOM of the reviews */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-100">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2.5">
                  <StarRow size={18} color="#fbbf24" />
                  <span className="font-heading font-bold text-sm sm:text-base text-slate-900">
                    4.9/5
                  </span>
                </div>
                <span className="font-body text-xs sm:text-sm text-slate-500 font-normal">
                  120+ verified reviews
                </span>
              </div>

              <div>
                <ExpandButton to="/contact" variant="orange" size="lg">
                  Become a Success Story
                </ExpandButton>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: 2 Counter-Scrolling Video Columns           */}
          {/* Left column moves DOWN, Right column moves UP             */}
          {/* Top & bottom gradient fades with shadows                  */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 w-full relative h-[580px] sm:h-[640px] lg:h-auto lg:min-h-[680px]">
            {/* Absolutely anchored so the marquee tracks can never inflate the
                row height — the frame simply takes the full height of the
                Client Stories section, which keeps three videos visible. */}
            <div className="absolute inset-0 overflow-hidden rounded-[26px]">
              {/* Top soft gradient & shadow fade — anchored at the frame edge but
                  solid white through the 100px inset, so the fade itself begins
                  right where the videos start. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[180px] sm:h-[212px] z-20"
                style={{
                  background:
                    "linear-gradient(to bottom, #ffffff 0%, #ffffff 55%, rgba(255,255,255,0.85) 70%, rgba(255,255,255,0) 100%)",
                }}
              />

              {/* Bottom soft gradient & shadow fade — same treatment mirrored */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-0 h-[180px] sm:h-[212px] z-20"
                style={{
                  background:
                    "linear-gradient(to top, #ffffff 0%, #ffffff 55%, rgba(255,255,255,0.85) 70%, rgba(255,255,255,0) 100%)",
                }}
              />

              {/* 2-column counter-scrolling grid:
                  - Left side moves DOWN
                  - Right side moves UP
              */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 h-full pt-[100px] pb-[100px]">
                <VerticalMarqueeColumn
                  direction="down"
                  items={VIDEO_COL_LEFT}
                  speed={32}
                  paused={videoModalOpen}
                  onSelectVideo={openVideo}
                />
                <VerticalMarqueeColumn
                  direction="up"
                  items={VIDEO_COL_RIGHT}
                  speed={32}
                  paused={videoModalOpen}
                  onSelectVideo={openVideo}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* Video Popup Modal with Background Blur                    */}
      {/* ========================================================= */}
      <AnimatePresence>
        {activeVideo && embedUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/92 backdrop-blur-[2px]"
            onClick={closeVideo}
          >
            {/* Fade + slide only — never scale the frame that holds the iframe,
                because resampling the video mid-animation is what makes it stutter. */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative w-full max-w-3xl rounded-[22px] overflow-hidden bg-slate-950 border border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeVideo}
                aria-label="Close video testimonial"
                className="group absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/20 transition-all hover:bg-white hover:text-slate-900 focus:outline-none cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Video frame — portrait, since these are YouTube Shorts */}
              <div className="flex justify-center bg-black">
                <div className="relative h-[68vh] max-h-[640px] aspect-[9/16] bg-black">
                  <iframe
                    src={embedUrl}
                    title={`${activeVideo.name} testimonial`}
                    className="h-full w-full border-0"
                    loading="eager"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Caption */}
              <div className="p-4 sm:p-5 bg-slate-900 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-semibold text-base sm:text-lg text-white">
                    {activeVideo.name}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-white/70 mt-0.5">
                    {activeVideo.role}
                  </p>
                </div>
                <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 border border-white/15">
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Client</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default TestimonialsSection;
