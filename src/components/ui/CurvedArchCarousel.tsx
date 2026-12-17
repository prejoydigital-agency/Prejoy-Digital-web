/**
 * CurvedArchCarousel
 * - 6px padding on all four sides inside each card
 * - 12px outer border radius, 7px inner image radius
 * - Enters swiftly from the right on load, then decelerates into an
 *   endless, seamless right-to-left cruise
 * - Purely visual: zero controls, zero hover, zero pointer interference
 */
import React, { useEffect, useRef, useState } from "react";
import { projectsData } from "@/data/projectsData";
import { WEBSITE_PROJECTS } from "@/data/projects/website";
import { isVideoModalActive } from "@/lib/video-modal-state";

// Pauses the continuous rAF cruise when the carousel is off-screen so it
// doesn't compete with scroll/layout work on low-power mobile cores.
function useVisibility(ref: React.RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true), {
      rootMargin: "200px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

/**
 * Hero arch cards show REAL client work pulled from the shared project data —
 * no demo mockups. Every website project is included and alternated one by one
 * with a project from another service (Meta Ads → Website → SEO → Website →
 * Google Ads → Website → Automation → Website …) so the website work never
 * appears back-to-back.
 */
const HERO_OTHER_PROJECT_IDS = [
  "meta-ads-542-sales",
  "seo-656-clicks-avg-position",
  "google-ads-963-conversions",
  "automation-quiz-leads-slack",
  "youtube-ads-33-5k-views",
  "meta-ads-432-sales-budget",
  "google-ads-10-42x-return",
  "seo-18-6k-clicks",
];

/**
 * One website project per round, each followed by a project from another service.
 * The blank orange-to-white gradient card (website-tax-accounting) is excluded.
 */
const HERO_PROJECT_IDS: string[] = (() => {
  const ids: string[] = [];
  const validWebsites = WEBSITE_PROJECTS.filter((p) => p.id !== "website-tax-accounting");
  for (let i = 0; i < validWebsites.length; i++) {
    const other = HERO_OTHER_PROJECT_IDS[i];
    if (typeof other === "string") ids.push(other);
    const website = validWebsites[i];
    if (website) ids.push(website.id);
  }
  const trailing = HERO_OTHER_PROJECT_IDS[validWebsites.length];
  if (typeof trailing === "string") ids.push(trailing);
  return ids;
})();

/**
 * Website project previews are 6–9 MB animated GIFs. The hero arch sits above
 * the fold and animates continuously, so it renders a lightweight still frame
 * of the exact same Cloudinary asset instead — the full animated previews stay
 * untouched on the Projects page and service pages.
 */
function heroImageFor(project: (typeof projectsData)[number]): string {
  if (project.filterCategory !== "website") return project.image;
  return project.image.replace("/upload/", "/upload/f_jpg,w_700,q_auto/");
}

const DEFAULT_SHOWCASE_ITEMS: ShowcaseItem[] = HERO_PROJECT_IDS.flatMap((id) => {
  const project = projectsData.find((p) => p.id === id);
  if (!project) return [];
  return [{ id: project.id, image: heroImageFor(project), alt: project.title }];
});

export interface ShowcaseItem {
  id: string;
  image: string;
  alt: string;
  fallbackType?: "horizon" | "phone" | "sunset";
}

function StudioFallbackArt({ type }: { type?: string }) {
  if (type === "phone") {
    return (
      <svg viewBox="0 0 320 320" className="h-full w-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="bg-phone" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#d7d9de" />
            <stop offset="100%" stopColor="#aeb2ba" />
          </linearGradient>
          <linearGradient id="ribbon-orange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fe4800" />
            <stop offset="55%" stopColor="#ef7d0a" />
            <stop offset="100%" stopColor="#ffd2b3" />
          </linearGradient>
        </defs>
        <rect width="320" height="320" fill="url(#bg-phone)" />
        <g transform="translate(160 160) rotate(-24) translate(-56 -112)">
          <rect x="0" y="0" width="112" height="224" rx="22" fill="#18181b" />
          <rect x="4" y="4" width="104" height="216" rx="19" fill="#f8fafc" />
          <path
            d="M4 44 C48 24, 72 104, 108 76 L108 168 C64 190, 42 118, 4 146 Z"
            fill="url(#ribbon-orange)"
          />
          <rect x="38" y="12" width="36" height="9" rx="4.5" fill="#09090b" />
        </g>
      </svg>
    );
  }

  if (type === "sunset") {
    return (
      <svg viewBox="0 0 320 320" className="h-full w-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sunset" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9498a1" />
            <stop offset="55%" stopColor="#1c1d21" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
          <linearGradient id="screen-glow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6b289" />
            <stop offset="55%" stopColor="#ef7d0a" />
            <stop offset="100%" stopColor="#3b2638" />
          </linearGradient>
        </defs>
        <rect width="320" height="320" fill="url(#bg-sunset)" />
        <polygon points="0,248 320,278 320,320 0,320" fill="#e5e7eb" />
        <g transform="translate(166 154) rotate(26) translate(-84 -78)">
          <rect
            x="14"
            y="0"
            width="140"
            height="94"
            rx="7"
            fill="#18181b"
            stroke="#71717a"
            strokeWidth="2"
          />
          <rect x="19" y="5" width="130" height="84" rx="4" fill="url(#screen-glow)" />
          <polygon points="14,94 154,94 168,144 0,144" fill="#a1a1aa" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 320" className="h-full w-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="bg-horizon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="50%" stopColor="#a1a1aa" />
          <stop offset="100%" stopColor="#e4e4e7" />
        </linearGradient>
        <radialGradient id="planet-sun" cx="50%" cy="76%" r="54%">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="30%" stopColor="#ef7d0a" />
          <stop offset="68%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#05070d" />
        </radialGradient>
      </defs>
      <rect width="320" height="320" fill="url(#bg-horizon)" />
      <polygon points="0,214 320,192 320,320 0,320" fill="#a1a1aa" />
      <g transform="translate(154 152) rotate(-5) translate(-88 -66)">
        <rect
          x="14"
          y="0"
          width="148"
          height="104"
          rx="7"
          fill="#09090b"
          stroke="#52525b"
          strokeWidth="2"
        />
        <rect x="19" y="5" width="138" height="94" rx="4" fill="url(#planet-sun)" />
        <rect x="0" y="104" width="176" height="8" rx="3" fill="#71717a" />
      </g>
    </svg>
  );
}

/**
 * Every dashboard screenshot in the showcase is 5:4 (800×640). Each card is
 * sized so its inner image frame is exactly 5:4, which means the image fills
 * the frame edge to edge — no empty letterbox space and nothing cropped.
 */
const CARD_PADDING = 6; // p-[6px]
const CARD_BORDER = 1; // border
const cardHeightFor = (cardWidth: number) =>
  Math.round(
    (cardWidth - (CARD_PADDING + CARD_BORDER) * 2) * 0.8 + (CARD_PADDING + CARD_BORDER) * 2,
  );

export interface CurvedArchCarouselProps {
  items?: ShowcaseItem[];
  cruiseSpeed?: number;
  entranceDelay?: number;
  sweepDuration?: number;
  className?: string;
}

export function CurvedArchCarousel({
  items = DEFAULT_SHOWCASE_ITEMS,
  cruiseSpeed = 4.6,
  entranceDelay = 1.0,
  sweepDuration = 1.35,
  className = "",
}: CurvedArchCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visible = useVisibility(containerRef);

  // Mirror visibility into a ref so the animation effect below does NOT
  // re-run when the carousel leaves/returns to the viewport. Re-running the
  // effect used to reset the entrance sweep, so scrolling back up to the
  // hero replayed the whole animation from the beginning. With the ref, the
  // rAF loop simply pauses off-screen and resumes exactly where it left off.
  const visibleRef = useRef(true);
  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  const [archMetrics, setArchMetrics] = useState({
    cardWidth: 340,
    cardHeight: 255,
    radius: 1380,
    chordGap: 44,
    stageHeight: 340,
    topCrestOffset: 24,
  });

  useEffect(() => {
    // Only recompute when the *width breakpoint* actually changes.
    // Mobile browsers fire `resize` when the address bar shows/hides on
    // scroll (height changes, width does not). Recomputing on every such
    // event created a new archMetrics object, retriggered the animation
    // effect, and restarted the entrance sweep mid-scroll.
    const getBreakpoint = (width: number) => {
      if (width < 640) return "sm";
      if (width < 1024) return "md";
      return "lg";
    };
    const metricsFor = (bp: string) => {
      if (bp === "sm")
        return {
          cardWidth: 200,
          cardHeight: cardHeightFor(200),
          radius: 720,
          chordGap: 28,
          stageHeight: 298,
          topCrestOffset: 14,
        };
      if (bp === "md")
        return {
          cardWidth: 280,
          cardHeight: cardHeightFor(280),
          radius: 1080,
          chordGap: 36,
          stageHeight: 372,
          topCrestOffset: 20,
        };
      return {
        cardWidth: 340,
        cardHeight: cardHeightFor(340),
        radius: 1380,
        chordGap: 44,
        stageHeight: 430,
        topCrestOffset: 24,
      };
    };

    let currentBp = getBreakpoint(window.innerWidth);
    setArchMetrics(metricsFor(currentBp));

    const onResize = () => {
      const bp = getBreakpoint(window.innerWidth);
      if (bp !== currentBp) {
        currentBp = bp;
        setArchMetrics(metricsFor(bp));
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Fewer looped cards on mobile = less DOM to transform each frame = smoother.
  const repeatCount = items.length < 5 ? 3 : 2;
  const loopedCards = Array.from({ length: repeatCount }, (_, groupIdx) =>
    items.map((item, itemIdx) => ({
      ...item,
      uniqueKey: `${item.id}-${groupIdx}-${itemIdx}`,
    })),
  ).flat();

  useEffect(() => {
    const { cardWidth, radius, chordGap, topCrestOffset } = archMetrics;
    const totalCards = loopedCards.length;

    const arcChord = cardWidth + chordGap;
    const stepRad = 2 * Math.asin(Math.min(0.95, arcChord / (2 * radius)));
    const stepDeg = (stepRad * 180) / Math.PI;
    const totalSpanDeg = stepDeg * totalCards;
    const halfSpanDeg = totalSpanDeg / 2;

    const clusterBaseAngleDeg = Math.min(34, halfSpanDeg * 0.72);
    const clusterStepDeg = stepDeg * 0.36;
    const clusterTuckYpx = Math.round(cardWidth * 0.14);

    let cruiseOffsetDeg = 0;
    let rafId: number | null = null;
    let startTime: number | null = null;
    let lastTime: number | null = null;
    // Cache the last written transform/z-index per card so we only touch the
    // DOM when a value actually changes — redundant style writes force style
    // recalculation every frame and were a major source of hero jank.
    const lastTransform: string[] = new Array(totalCards).fill("");
    const lastZIndex: number[] = new Array(totalCards).fill(-1);

    const getArchPose = (deg: number) => {
      const rad = (deg * Math.PI) / 180;
      const x = radius * Math.sin(rad);
      const y = radius * (1 - Math.cos(rad)) + topCrestOffset;
      return { x, y, rot: deg };
    };

    const renderFrame = (now: number) => {
      // Pause the loop entirely when off-screen — no transform writes, no
      // layout work, so scrolling past this section stays smooth on mobile.
      if (!visibleRef.current || isVideoModalActive()) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      if (startTime === null) {
        startTime = now;
        lastTime = now;
      }

      const elapsedSec = (now - startTime) / 1000;
      const dt = Math.min(0.05, Math.max(0, (now - (lastTime ?? now)) / 1000));
      lastTime = now;

      const sweepElapsed = Math.max(0, elapsedSec - entranceDelay);
      const rawSweepProgress = Math.min(1, sweepElapsed / sweepDuration);
      const unfoldProgress = 1 - Math.pow(1 - rawSweepProgress, 3);

      if (elapsedSec > entranceDelay) {
        const fastBoostDeceleration = Math.pow(1 - rawSweepProgress, 2);
        const currentSpeedDegPerSec = cruiseSpeed + 34 * fastBoostDeceleration;
        cruiseOffsetDeg -= currentSpeedDegPerSec * dt;
      }

      for (let i = 0; i < totalCards; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const clusterAngleDeg = clusterBaseAngleDeg + i * clusterStepDeg;
        const clusterPose = getArchPose(clusterAngleDeg);
        const stackedX = clusterPose.x;
        const stackedY = clusterPose.y + clusterTuckYpx * (i % 3) * 0.35;
        const stackedRot = clusterPose.rot + 2.5;

        const rawTargetAngle = i * stepDeg + cruiseOffsetDeg;
        const wrappedTargetDeg =
          ((((rawTargetAngle + halfSpanDeg) % totalSpanDeg) + totalSpanDeg) % totalSpanDeg) -
          halfSpanDeg;
        const targetPose = getArchPose(wrappedTargetDeg);

        const x = stackedX + (targetPose.x - stackedX) * unfoldProgress;
        const y = stackedY + (targetPose.y - stackedY) * unfoldProgress;
        const rot = stackedRot + (targetPose.rot - stackedRot) * unfoldProgress;

        const nextTransform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg)`;
        if (lastTransform[i] !== nextTransform) {
          lastTransform[i] = nextTransform;
          el.style.transform = nextTransform;
        }

        const zIndex = unfoldProgress < 0.99 ? totalCards - i : 1;
        if (lastZIndex[i] !== zIndex) {
          lastZIndex[i] = zIndex;
          el.style.zIndex = String(zIndex);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [archMetrics, loopedCards.length, cruiseSpeed, entranceDelay, sweepDuration]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  return (
    <div
      ref={containerRef}
      aria-label="Product showcase arch"
      className={`pointer-events-none relative w-full select-none overflow-hidden ${className}`}
      style={{ height: `${archMetrics.stageHeight}px` }}
    >
      <div className="relative h-full w-full">
        {loopedCards.map((card, index) => {
          const isFailed = Boolean(failedImages[card.id]);

          return (
            <div
              key={card.uniqueKey}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{
                width: `${archMetrics.cardWidth}px`,
                height: `${archMetrics.cardHeight}px`,
                left: "50%",
                top: "0px",
                willChange: "transform",
              }}
              className="absolute rounded-[12px] border border-neutral-200/85 bg-white p-[6px]"
            >
              {/* Inner frame is exactly 5:4 (matches the 800×640 dashboards),
                  so the screenshot fills it with no empty space. */}
              <div className="h-full w-full overflow-hidden rounded-[7px] bg-white">
                {!isFailed && card.image ? (
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    draggable={false}
                    onError={() => handleImageError(card.id)}
                    className="block h-full w-full object-contain"
                  />
                ) : (
                  <StudioFallbackArt type={card.fallbackType as "horizon" | "phone" | "sunset"} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CurvedArchCarousel;
