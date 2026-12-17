import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * CloudTransition
 * A multi-layered atmospheric "cloud melt" that dissolves the hard horizontal
 * seam between a colored / image hero section and the white content below.
 *
 * Soft white cloud blobs drift gently near the top of the band, feathering
 * upward into the hero, while a guaranteed solid-white gradient anchors the
 * bottom — so the next section reads as a clean white surface with no seam.
 *
 * Theme-agnostic: the clouds are white, so the melt reads correctly over an
 * image hero (Home) or a colored gradient hero (Home V2) alike.
 */
export interface CloudTransitionProps {
  className?: string;
}

type Cloud = {
  left: number;
  top: number;
  width: number;
  height: number;
  opacity: number;
  dx: number;
  dy: number;
  duration: number;
  blur: number;
};

const CLOUDS: Cloud[] = [
  {
    left: 6,
    top: -38,
    width: 42,
    height: 120,
    opacity: 0.95,
    dx: 16,
    dy: -6,
    duration: 19,
    blur: 26,
  },
  {
    left: 30,
    top: -52,
    width: 50,
    height: 150,
    opacity: 1,
    dx: -12,
    dy: -4,
    duration: 23,
    blur: 30,
  },
  {
    left: 58,
    top: -44,
    width: 46,
    height: 140,
    opacity: 0.97,
    dx: 14,
    dy: -8,
    duration: 21,
    blur: 28,
  },
  {
    left: 78,
    top: -34,
    width: 40,
    height: 120,
    opacity: 0.92,
    dx: -18,
    dy: -5,
    duration: 25,
    blur: 26,
  },
  {
    left: 44,
    top: -60,
    width: 56,
    height: 170,
    opacity: 0.9,
    dx: 10,
    dy: -10,
    duration: 27,
    blur: 34,
  },
  {
    left: 18,
    top: -28,
    width: 34,
    height: 100,
    opacity: 0.85,
    dx: 20,
    dy: -3,
    duration: 17,
    blur: 22,
  },
];

export function CloudTransition({ className = "" }: CloudTransitionProps) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full overflow-hidden h-[80px] sm:h-[120px] ${className}`}
    >
      {/* Horizontal white drop shadow — soft shadow cast upward from the white section into the hero */}
      <div
        className="absolute inset-x-0 top-0 h-[60%]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,23,42,0.07) 0%, rgba(15,23,42,0.04) 30%, rgba(15,23,42,0.015) 60%, rgba(15,23,42,0) 100%)",
          filter: "blur(6px)",
        }}
      />

      {/* Drifting cloud blobs — soft white radial gradients, blurred, feathering up into the hero */}
      <div className="absolute inset-0">
        {CLOUDS.map((c, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${c.left}%`,
              top: `${c.top}%`,
              width: `${c.width}%`,
              height: `${c.height}%`,
              opacity: c.opacity,
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.82) 38%, rgba(255,255,255,0.32) 62%, rgba(255,255,255,0) 78%)",
              filter: `blur(${c.blur}px)`,
              willChange: "transform",
            }}
            animate={reduce ? { x: 0, y: 0 } : { x: [0, c.dx, 0], y: [0, c.dy, 0] }}
            transition={{
              duration: c.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Guaranteed solid-white anchor at the bottom so the next section has no seam */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 42%, rgba(255,255,255,0.92) 70%, #ffffff 100%)",
        }}
      />

      {/* Faint cool light wash for atmospheric depth (very subtle, stays near-white) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, rgba(241,245,249,0.35) 0%, rgba(255,255,255,0) 60%)",
        }}
      />

      {/* Crisp white edge line — guarantees a clean horizontal separation with a soft drop shadow */}
      <div
        className="absolute inset-x-0 bottom-0 h-[2px]"
        style={{ background: "#ffffff", boxShadow: "0 -2px 8px -2px rgba(15,23,42,0.06)" }}
      />
    </div>
  );
}

export default CloudTransition;
