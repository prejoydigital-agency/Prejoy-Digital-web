import React, { useState, useEffect, useRef } from "react";
import { X, Play, ArrowUpRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { setVideoModalActive } from "@/lib/video-modal-state";

interface ClientFeedbackVideoWidgetProps {
  videoUrl?: string;
  thumbnailUrl?: string;
  clientName?: string;
  clientCompany?: string;
  quote?: string;
}

/**
 * ClientFeedbackVideoWidget
 * A small, floating client-video testimonial prompt anchored to the
 * bottom-left with a 15px margin. It stays hidden until the user scrolls
 * past the About Us section (marked with `data-feedback-trigger`), so it
 * never covers the hero. The card has a vibrant orange background with a
 * uniform 4px padding, and clicking it opens a clean, minimal video modal.
 */
export function ClientFeedbackVideoWidget({
  // Real client review short — the same video used in the Client Stories section.
  videoUrl = "https://www.youtube.com/embed/hVJBzrNLkLc?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3",
  thumbnailUrl = "https://i.ytimg.com/vi/hVJBzrNLkLc/oar2.jpg",
  clientName = "Caral Richard",
  clientCompany = "Verified Client",
  quote = "Pretom Sarkar is very knowledgeable about Facebook Ads. The campaign was built quickly and produced 3 leads within the first 24 hours. Thanks to the agency PreJoy Digital and their members!",
}: ClientFeedbackVideoWidgetProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const sentinelRef = useRef<Element | null>(null);

  // Opening the video pauses every background animation (marquee loops, CSS
  // marquees, Lenis smooth scroll) so playback stays smooth instead of stuttering.
  const openModal = () => {
    setIsModalOpen(true);
    setVideoModalActive(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setVideoModalActive(false);
  };

  // Never leave the page frozen if this widget unmounts with the modal open.
  useEffect(() => () => setVideoModalActive(false), []);

  // Reveal the widget only after the About Us sentinel has scrolled past
  // the bottom of the viewport. Falls back to a scroll threshold on pages
  // that don't include the sentinel (so it never blocks the hero).
  useEffect(() => {
    const sentinel = document.querySelector("[data-feedback-trigger]");
    sentinelRef.current = sentinel;

    if (sentinel) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const rect = entry.boundingClientRect;
          // sentinel above the viewport => user has scrolled past About Us
          if (rect.bottom < 0) setRevealed(true);
          else if (rect.top > window.innerHeight) setRevealed(false);
        },
        { root: null, threshold: [0, 0.1, 1] },
      );
      observer.observe(sentinel);
      return () => observer.disconnect();
    }

    // Fallback: reveal after a modest scroll on other routes
    const onScroll = () => setRevealed(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!revealed || dismissed) return null;

  return (
    <>
      <AnimatePresence>
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="fixed bottom-[15px] left-[15px] z-50 w-[143px] select-none sm:w-[163px]"
          aria-label="Client video testimonial widget"
        >
          {/* Orange frame with 4px padding all around */}
          <div
            className="relative rounded-[14px] p-[4px] transition-transform duration-300 hover:scale-[1.02]"
            style={{
              background:
                "linear-gradient(135deg, var(--btn-orange-from) 0%, var(--btn-orange-to) 100%)",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDismissed(true);
              }}
              aria-label="Dismiss client feedback video"
              className="absolute -top-1.5 -right-1.5 z-30 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white shadow-md transition-colors hover:bg-slate-700 focus:outline-none"
            >
              <X className="h-3 w-3" />
            </button>

            <div
              onClick={openModal}
              className="group relative cursor-pointer overflow-hidden rounded-[11px] bg-slate-900"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={thumbnailUrl}
                  alt="Client review preview"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-orange-600 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <span className="absolute inline-flex h-5 w-5 animate-ping rounded-full bg-orange-400/40 opacity-75" />
                    <Play className="relative h-3.5 w-3.5 fill-orange-600 ml-0.5" />
                  </span>
                </div>
              </div>

              {/* Caption inside the orange-padded frame */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-2 py-1.5">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-heading font-semibold text-white">
                    Client Feedback
                  </p>
                  <p className="truncate text-[9px] text-white/85">{clientName}</p>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/90" />
              </div>
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>

      {/* Clean expanded video modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-[2px]"
            onClick={closeModal}
          >
            {/* Fade + slide only — scaling the frame that holds the iframe forces
                the browser to resample the video every frame and it stutters. */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl"
            >
              {/* Compact header */}
              <div className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-sm font-heading font-bold text-slate-900">
                    Verified Client Review
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Video */}
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={videoUrl}
                  title="Client Testimonial Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="eager"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>

              {/* Footer */}
              <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium italic leading-relaxed text-slate-600">
                    “{quote}”
                  </p>
                  <div className="mt-2">
                    <h4 className="text-sm font-heading font-bold text-slate-900">{clientName}</h4>
                    <p className="text-xs text-slate-500">{clientCompany}</p>
                  </div>
                </div>
                <a
                  href="/contact"
                  onClick={closeModal}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-orange-500 px-4 py-2 text-xs font-heading font-semibold text-white shadow-md transition-colors hover:bg-orange-600"
                >
                  <span>Book a Free Strategy Call</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ClientFeedbackVideoWidget;
