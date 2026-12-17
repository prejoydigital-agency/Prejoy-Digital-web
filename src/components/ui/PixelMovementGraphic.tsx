import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * PixelMovementGraphic
 * A full-card overlay of small pixel squares drawn as **strokes only**
 * (outlines, never filled) using the card's border color. The squares
 * fade in across the card left → right, and the stroke darkens from the
 * top-left corner toward the bottom-right corner — like a grain/particle
 * field conveying motion across the whole card. Respects prefers-reduced-motion.
 *
 * Mounted as an absolute inset-0 overlay (pointer-events-none) so it sits
 * behind the card's text content.
 */
export function PixelMovementGraphic({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  // Denser grid — more pixels across the whole card.
  const COLS = 22;
  const ROWS = 14;
  const cell = 100 / COLS; // % per cell
  const rows = Array.from({ length: ROWS }, (_, i) => i);
  const cols = Array.from({ length: COLS }, (_, i) => i);

  // Normalized darkness 0..1 along the top-left → bottom-right diagonal,
  // curved so the bottom-right is noticeably more intense.
  const darkness = (r: number, c: number) => {
    const d = (r + c) / (ROWS - 1 + COLS - 1); // 0 (top-left) .. 1 (bottom-right)
    return d * d; // ease toward bottom-right for stronger intensity there
  };

  if (reduce) {
    return (
      <div
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
          {rows.flatMap((r) =>
            cols.map((c) => {
              const d = darkness(r, c);
              const op = 0.18 + d * 0.6; // 0.18 .. 0.78
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * cell + cell * 0.18}
                  y={r * cell + cell * 0.18}
                  width={cell * 0.64}
                  height={cell * 0.64}
                  rx={cell * 0.12}
                  fill="none"
                  stroke="#94a3b8"
                  strokeOpacity={op}
                  strokeWidth={0.3}
                />
              );
            }),
          )}
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        {rows.flatMap((r) =>
          cols.map((c) => {
            const d = darkness(r, c);
            const op = 0.14 + d * 0.66; // 0.14 .. 0.8 — much stronger bottom-right
            // stagger reveal left → right (by column), gentle row offset
            const delay = c * 0.022 + r * 0.006;
            return (
              <motion.rect
                key={`${r}-${c}`}
                x={c * cell + cell * 0.18}
                y={r * cell + cell * 0.18}
                width={cell * 0.64}
                height={cell * 0.64}
                rx={cell * 0.12}
                fill="none"
                stroke="#94a3b8"
                strokeOpacity={0}
                strokeWidth={0.3}
                initial={{ opacity: 0, x: -2 }}
                whileInView={{ opacity: 1, x: 0, strokeOpacity: op }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.4,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
}

export default PixelMovementGraphic;
