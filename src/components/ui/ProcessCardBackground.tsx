import React, { useId, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ProcessCardBackgroundProps {
  stepIndex?: number;
  className?: string;
}

/**
 * ProcessCardBackground
 * Recreates the exact pixel mosaic background from the reference image:
 * - Sweeping diagonal from bright white (top-left) to deep blackish-slate #111c2d / #0d1a2b (bottom-right).
 * - Rich pixel mosaic matrix with:
 *   - Deep dark slate/black tiles in the lower-right zone.
 *   - Dissolving grayscale dither tiles across the sweeping organic curve.
 *   - Luminous glowing orange accent pixels (#fe4800, #ef7d0a, #f59e0b) scattered in the dark field.
 *   - Crisp, clean white canvas in the upper-left quadrant so step numbers and text remain 100% legible.
 */
export function ProcessCardBackground({
  stepIndex = 0,
  className = "",
}: ProcessCardBackgroundProps) {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const COLS = 26;
  const ROWS = 26;

  // Generate deterministic grid of pixels based on stepIndex
  const tiles = useMemo(() => {
    // Seeded pseudo-random generator
    let seed = (stepIndex + 1) * 987654321;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const list: Array<{
      id: string;
      c: number;
      r: number;
      color: string;
      opacity: number;
      isAccent: boolean;
      delay: number;
    }> = [];

    // Specific accent spots for maximum visual fidelity to the reference image
    const accentSeeds = new Set([
      // High-contrast scattered orange accent pixels in the dark zone
      `24-5`,
      `25-6`,
      `22-9`,
      `23-9`,
      `17-16`,
      `21-16`,
      `18-20`,
      `22-19`,
      `15-23`,
      `24-24`,
      `12-25`,
      `2-0`,
      `1-1`,
    ]);

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        // Normalized coordinates 0..1
        const u = c / (COLS - 1);
        const v = r / (ROWS - 1);

        // Distance along diagonal top-left (0) to bottom-right (2)
        // Add subtle wave curvature matching the reference image's sweeping arc
        const wave = u * 0.95 + v * 0.95 + 0.14 * Math.sin(u * 3.8 - v * 2.2 + stepIndex * 0.4);

        const key = `${c}-${r}`;
        const roll = rnd();

        // 1. Bright white / top-left zone (where text sits)
        if (wave < 0.6) {
          // Very rare faint pixel in the white zone (like the reference image's top edge)
          if ((c === 1 && r === 1) || (c === 2 && r === 0)) {
            list.push({
              id: key,
              c,
              r,
              color: "#ef7d0a",
              opacity: 0.9,
              isAccent: true,
              delay: (c + r) * 0.015,
            });
          } else if (wave > 0.46 && roll < 0.16) {
            // Light silver dither edge
            list.push({
              id: key,
              c,
              r,
              color: roll < 0.08 ? "#cbd5e1" : "#e2e8f0",
              opacity: 0.5 + roll * 0.3,
              isAccent: false,
              delay: (c + r) * 0.015,
            });
          }
          continue;
        }

        // 2. Transition boundary zone (0.60 .. 0.92)
        if (wave >= 0.6 && wave < 0.92) {
          const t = (wave - 0.6) / 0.32; // 0..1 inside transition
          // Probability of having a tile increases with t
          if (roll < t * 0.85 + 0.1) {
            const isOrange = accentSeeds.has(key) || (t > 0.6 && roll < 0.055);
            let color = "#1e293b";
            let op = 0.75 + roll * 0.25;

            if (isOrange) {
              color = roll > 0.5 ? "#fe4800" : "#ef7d0a";
              op = 1;
            } else if (t < 0.35) {
              color = roll > 0.5 ? "#cbd5e1" : "#94a3b8";
            } else if (t < 0.68) {
              color = roll > 0.5 ? "#64748b" : "#475569";
            } else {
              color = roll > 0.4 ? "#111c2d" : "#1e293b";
            }

            list.push({
              id: key,
              c,
              r,
              color,
              opacity: op,
              isAccent: isOrange,
              delay: (c + r) * 0.014,
            });
          }
          continue;
        }

        // 3. Deep dark bottom-right zone (wave >= 0.92)
        // High tile density
        if (roll < 0.92) {
          const isOrange = accentSeeds.has(key) || roll < 0.065;
          let color = "#111c2d";
          let op = 0.94;

          if (isOrange) {
            color = roll > 0.5 ? "#fe4800" : "#ef7d0a";
            op = 1;
          } else {
            // Variation of dark tones: deep slate black #0d1a2b, dark navy #111c2d, charcoal #1c2738
            if (roll < 0.35) color = "#0d1a2b";
            else if (roll < 0.7) color = "#111c2d";
            else color = "#1b283d";
            op = 0.82 + roll * 0.18;
          }

          list.push({
            id: key,
            c,
            r,
            color,
            opacity: op,
            isAccent: isOrange,
            delay: (c + r) * 0.012,
          });
        }
      }
    }

    return list;
  }, [stepIndex]);

  const cell = 100 / COLS;
  const tileSize = cell * 0.92; // Slight spacing gap between tiles

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Base Canvas: Pure white with smooth bottom-right dark gradient melt */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 75% 75% at 105% 105%, #0d1a2b 0%, #111c2d 38%, rgba(17, 28, 45, 0.45) 58%, transparent 78%),
            #ffffff
          `,
        }}
      />

      {/* SVG Pixel Matrix */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <filter id={`accent-glow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="0.4" result="glow" />
            <feComposite in="SourceGraphic" in2="glow" operator="over" />
          </filter>
        </defs>

        {tiles.map((tile) => {
          const x = tile.c * cell + (cell - tileSize) / 2;
          const y = tile.r * cell + (cell - tileSize) / 2;

          if (reduce) {
            return (
              <rect
                key={tile.id}
                x={x}
                y={y}
                width={tileSize}
                height={tileSize}
                rx={0.25}
                fill={tile.color}
                fillOpacity={tile.opacity}
                filter={tile.isAccent ? `url(#accent-glow-${uid})` : undefined}
              />
            );
          }

          return (
            <motion.rect
              key={tile.id}
              x={x}
              y={y}
              width={tileSize}
              height={tileSize}
              rx={0.25}
              fill={tile.color}
              initial={{
                opacity: 0,
                scale: 0.65,
              }}
              whileInView={{
                opacity: tile.opacity,
                scale: 1,
              }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: tile.delay,
                ease: [0.22, 1, 0.36, 1],
              }}
              filter={tile.isAccent ? `url(#accent-glow-${uid})` : undefined}
            />
          );
        })}
      </svg>
    </div>
  );
}

export default ProcessCardBackground;
