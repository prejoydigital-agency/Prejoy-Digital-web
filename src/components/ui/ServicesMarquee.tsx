import React from "react";

export interface MarqueeItem {
  id: string;
  label: string;
}

const DEFAULT_MARQUEE_ITEMS: MarqueeItem[] = [
  { id: "seo-1", label: "SEO" },
  { id: "product-design", label: "Product Design" },
  { id: "uiux-design", label: "UIUX Design" },
  { id: "branding", label: "Branding" },
  { id: "web-development", label: "Web Development" },
  { id: "landing-page", label: "Landing Page" },
  { id: "marketing", label: "Marketing" },
  { id: "seo-2", label: "SEO" },
  { id: "google-ads", label: "Google Ads" },
  { id: "meta-ads", label: "Meta Ads" },
  { id: "tiktok-ads", label: "TikTok Ads" },
  { id: "instagram-ads", label: "Instagram Ads" },
  { id: "performance-ads", label: "Performance Ads" },
];

/**
 * 8-pointed starburst / asterisk icon matching the reference screenshot.
 * Vibrant orange #ef7d0a with rounded teardrop rays.
 */
function OrangeStarburst({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className} shrink-0 text-[#ef7d0a]`}
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1.3" />
      <g stroke="#ef7d0a" strokeWidth="2.5" strokeLinecap="round">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
        <line x1="5.64" y1="18.36" x2="18.36" y2="5.64" />
      </g>
    </svg>
  );
}

export function ServicesMarquee({
  items = DEFAULT_MARQUEE_ITEMS,
  className = "",
}: {
  items?: MarqueeItem[];
  className?: string;
}) {
  // Repeating items so each strip is wide enough for all screen sizes
  const strip = [...items, ...items];

  // Edge fade via CSS mask on the track — no overlay divs, so there is no
  // white "overlay" sitting on top of the cards (the previous overlay bug).
  const trackMask =
    "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)";

  return (
    <section
      aria-label="Capabilities marquee"
      className={`relative w-full overflow-hidden bg-white pt-[50px] pb-[50px] select-none ${className}`}
    >
      {/* Dual marquee tracks for seamless 100% infinite loop.
          The mask fades both edges cleanly without any overlay element. */}
      <div
        className="marquee-track-container flex w-full overflow-hidden"
        style={{
          maskImage: trackMask,
          WebkitMaskImage: trackMask,
        }}
      >
        <div className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5 animate-marquee motion-reduce:animate-none">
          {strip.map((item, idx) => (
            <div
              key={`a-${item.id}-${idx}`}
              className="flex shrink-0 items-center gap-3 sm:gap-3.5 rounded-xl border border-slate-200/90 bg-white px-5 py-3 sm:px-6 sm:py-3.5 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.05)]"
            >
              <OrangeStarburst className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-heading font-semibold text-sm sm:text-[15px] tracking-tight text-slate-900 whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-4 sm:gap-5 pr-4 sm:pr-5 animate-marquee motion-reduce:animate-none"
        >
          {strip.map((item, idx) => (
            <div
              key={`b-${item.id}-${idx}`}
              className="flex shrink-0 items-center gap-3 sm:gap-3.5 rounded-xl border border-slate-200/90 bg-white px-5 py-3 sm:px-6 sm:py-3.5 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.05)]"
            >
              <OrangeStarburst className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-heading font-semibold text-sm sm:text-[15px] tracking-tight text-slate-900 whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesMarquee;
