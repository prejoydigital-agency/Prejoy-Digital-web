import React, { useId } from "react";

interface SCurveOrangeGradientBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * SCurveOrangeGradientBackground
 *
 * Renders a broad central white (#ffffff) ribbon with multiple smooth,
 * undulating serpentine curves sweeping from top-left down through the middle
 * to the bottom-right, flanked by rich orange corner lobes (#ef7d0a deepening
 * to #fe4800) at the top-right and bottom-left with a subtle, balanced glassy
 * finish.
 *
 * Background-only: no copy/code/HUD chrome — just the gradient layer.
 */
export function SCurveOrangeGradientBackground({
  children,
  className = "",
}: SCurveOrangeGradientBackgroundProps) {
  const uid = useId().replace(/:/g, "");
  const topLeftGradId = `tl-grad-${uid}`;
  const bottomRightGradId = `br-grad-${uid}`;
  const topSheenId = `tl-sheen-${uid}`;
  const bottomSheenId = `br-sheen-${uid}`;
  const softBlurId = `soft-blur-${uid}`;
  const microBlurId = `micro-blur-${uid}`;

  // Multi-wave serpentine path for the Top-Left orange lobe (keeps broad white center)
  const topLeftSerpentinePath = `
    M -140 -140
    L 1320 -140
    C 1220 -20, 1140 85, 1010 120
    C 870 158, 860 275, 725 325
    C 585 375, 535 280, 415 340
    C 295 400, 325 530, 205 595
    C 95 655, 25 630, -140 725
    Z
  `;

  // Multi-wave serpentine path for the Bottom-Right orange lobe (mirroring waves with wide white gap)
  const bottomRightSerpentinePath = `
    M 1740 1140
    L 280 1140
    C 380 1020, 460 915, 590 880
    C 730 842, 740 725, 875 675
    C 1015 625, 1065 720, 1185 660
    C 1305 600, 1275 470, 1395 405
    C 1505 345, 1575 370, 1740 275
    Z
  `;

  return (
    <div className={`relative w-full overflow-hidden bg-white select-none ${className}`}>
      {/* Layer 1: Multi-Wave Serpentine Vector Mesh (#ffffff -> #ef7d0a -> #fe4800) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ transform: "translateZ(0)", willChange: "auto" }}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* Smooth Gaussian blur preserving vibrant saturation while feathering edges */}
          <filter id={softBlurId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="52" />
          </filter>

          {/* Subtle inner glow blur for crisp serpentine curve definition */}
          <filter id={microBlurId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="24" />
          </filter>

          {/* Micro-grain removed: feTurbulence over the full canvas is the
              single most expensive filter on mobile GPUs and repaints every
              frame while the hero carousel animates above it. */}

          {/* Top-Left Corner Rich Orange Gradient: #fe4800 corner -> #ef7d0a body -> soft #ffffff edge */}
          <linearGradient id={topLeftGradId} x1="4%" y1="4%" x2="64%" y2="66%">
            <stop offset="0%" stopColor="#fe4800" stopOpacity="1" />
            <stop offset="32%" stopColor="#f85f04" stopOpacity="0.98" />
            <stop offset="64%" stopColor="#ef7d0a" stopOpacity="0.93" />
            <stop offset="86%" stopColor="#f59636" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Bottom-Right Corner Rich Orange Gradient: #fe4800 corner -> #ef7d0a body -> soft #ffffff edge */}
          <linearGradient id={bottomRightGradId} x1="96%" y1="96%" x2="36%" y2="34%">
            <stop offset="0%" stopColor="#fe4800" stopOpacity="1" />
            <stop offset="32%" stopColor="#f85f04" stopOpacity="0.98" />
            <stop offset="64%" stopColor="#ef7d0a" stopOpacity="0.93" />
            <stop offset="86%" stopColor="#f59636" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Subtle Glass Specular Sheen (toned down so orange stays vibrant) */}
          <linearGradient id={topSheenId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id={bottomSheenId} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Pure White Canvas Base */}
        <rect width="1600" height="1000" fill="#ffffff" />

        {/* Mirrored horizontally: the white ribbon now sweeps from the top-left
            through the middle down to the bottom-right, with the orange lobes
            anchored at the top-right and bottom-left corners. */}
        <g transform="translate(1600 0) scale(-1 1)">
          {/* Soft Diffused Base Serpentine Wave Pass */}
          <g filter={`url(#${softBlurId})`}>
            <path d={topLeftSerpentinePath} fill={`url(#${topLeftGradId})`} />
            <path d={bottomRightSerpentinePath} fill={`url(#${bottomRightGradId})`} />
          </g>

          {/* Secondary Wave Contour Pass so the multiple curves read clearly & organically */}
          <g filter={`url(#${microBlurId})`} opacity="0.62">
            <path d={topLeftSerpentinePath} fill={`url(#${topLeftGradId})`} />
            <path d={bottomRightSerpentinePath} fill={`url(#${bottomRightGradId})`} />
          </g>

          {/* Light Specular Glass Highlight along the Serpentine Crests */}
          <g filter={`url(#${microBlurId})`}>
            <path d={topLeftSerpentinePath} fill={`url(#${topSheenId})`} />
            <path d={bottomRightSerpentinePath} fill={`url(#${bottomSheenId})`} />
          </g>
        </g>
      </svg>

      {/* Layer 2: Corner Depth Anchors ensuring true #fe4800 richness at outer corners */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(circle at 100% 0%, rgba(254, 72, 0, 0.72) 0%, rgba(239, 125, 10, 0.24) 26%, transparent 50%),
            radial-gradient(circle at 0% 100%, rgba(254, 72, 0, 0.72) 0%, rgba(239, 125, 10, 0.24) 26%, transparent 50%)
          `,
        }}
      />

      {/* Layer 3: Light white veil (backdrop-filter removed — a full-viewport
          live blur forced the browser to re-filter the SVG every animation
          frame, which was the main source of hero lag on desktop & mobile) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.01) 48%, rgba(255,255,255,0.08) 100%)",
        }}
      />

      {/* Foreground Content Slot */}
      {children && <div className="relative z-10">{children}</div>}
    </div>
  );
}

export default SCurveOrangeGradientBackground;
