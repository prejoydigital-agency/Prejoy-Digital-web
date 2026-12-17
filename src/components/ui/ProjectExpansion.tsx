import React, { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { ProjectItem } from "@/data/projectsData";

export type DeviceMode = "mobile" | "tablet" | "desktop";

/** Tracks mobile (<640) / tablet (<1024) / desktop based on the live viewport. */
export function useDeviceMode(): DeviceMode {
  const [mode, setMode] = useState<DeviceMode>("desktop");
  useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () => {
      const w = window.innerWidth;
      setMode(w < 640 ? "mobile" : w < 1024 ? "tablet" : "desktop");
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return mode;
}

export interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ExpansionState {
  project: ProjectItem;
  anchor: AnchorRect;
}

/**
 * Owns the expanded-project state, locks body scroll while open, closes on
 * Escape, and reports the current device mode. Each section that shows
 * project cards calls this once and renders a single `<ProjectExpansionOverlay>`.
 */
export function useProjectExpansion() {
  const [expanded, setExpanded] = useState<ExpansionState | null>(null);
  const mode = useDeviceMode();

  // Lock background scrolling while a card is expanded.
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev || "";
    };
  }, [expanded]);

  // Escape closes the overlay.
  useEffect(() => {
    if (!expanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  const expand = useCallback((project: ProjectItem, el: HTMLElement | null) => {
    if (!el) return;
    const r = el.getBoundingClientRect();
    setExpanded({
      project,
      anchor: { x: r.left, y: r.top, width: r.width, height: r.height },
    });
  }, []);

  const close = useCallback(() => setExpanded(null), []);

  return { expanded, expand, close, mode };
}

export interface ProjectExpansionOverlayProps {
  state: ExpansionState | null;
  mode: DeviceMode;
  /** Available content width on desktop — the image expands to this (4:3). */
  containerWidth: number;
  onClose: () => void;
  /** Namespace so two sections never collide on shared layoutId. */
  layoutPrefix: string;
}

/**
 * Responsive project-card expansion.
 *
 * Desktop  — image morphs (shared layoutId) from its grid slot to a centered
 *            4:3 image sized to the available content width.
 * Tablet   — same morph, image target ~600×450 (scaled down if the viewport is
 *            narrower), centered, 4:3.
 * Mobile   — NO scaling. The image stays at its original rect (sharp) while a
 *            blurred backdrop dims the surrounding page; a Close button dismisses.
 *
 * The grid card image is always mounted with the matching layoutId, so on close
 * the overlay image unmounts and the grid image morphs back into place.
 */
export function ProjectExpansionOverlay({
  state,
  mode,
  containerWidth,
  onClose,
  layoutPrefix,
}: ProjectExpansionOverlayProps) {
  const reduce = useReducedMotion();
  if (typeof document === "undefined") return null;

  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  // Compute the target image dimensions for the current device.
  let targetW = 0;
  let targetH = 0;

  if (state) {
    if (mode === "mobile") {
      // Mobile: same centered morph as tablet, scaled to the viewport.
      targetW = Math.min(vw - 32, 420);
      targetH = targetW * 0.8;
    } else if (mode === "tablet") {
      targetW = Math.min(600, vw - 48);
      targetH = targetW * 0.8;
    } else {
      targetW = Math.min(Math.max(containerWidth, 320), 1100);
      targetH = targetW * 0.8;
    }
    // Never let the expanded card overflow the viewport height.
    const maxH = vh * 0.9 - 180;
    if (targetH > maxH) {
      targetH = Math.max(maxH, 200);
      targetW = targetH / 0.8;
    }
  }

  const morph = reduce
    ? { duration: 0.25 }
    : { type: "spring" as const, stiffness: 260, damping: 30, mass: 0.7 };

  const lid = state ? `${layoutPrefix}-${state.project.id}` : "";

  return createPortal(
    <AnimatePresence>
      {state && (
        <motion.div
          key="proj-overlay"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          {/* Blurred backdrop — click to close. z-0 stays below the card
              and the close button. */}
          <div
            className="absolute inset-0 z-0 bg-black/55 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Desktop / tablet / mobile: the ENTIRE white card is the shared-layout
              element, so it morphs from the grid image frame's position and
              the white background scales up together with the image instead
              of fading/popping in separately. overflow-hidden clips the
              title/metrics until the card has grown into place. */}
          <motion.div
            layoutId={lid}
            className="relative z-10 mx-4 flex max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-[18px] bg-white p-3 shadow-2xl"
            style={{ width: targetW + 24 }}
            transition={morph}
          >
            <div className="aspect-[5/4] w-full overflow-hidden rounded-[12px] border border-[#eaedf2] bg-white flex items-center justify-center">
              <img
                src={state.project.image}
                alt={state.project.title}
                draggable={false}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
              <h3 className="font-heading text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                {state.project.title}
              </h3>
              <span className="shrink-0 font-body text-xs font-medium text-slate-400 sm:text-sm">
                {state.project.categoryLabel}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 px-2 pb-2 pt-2">
              {state.project.metrics.slice(0, 3).map((m) => (
                <span
                  key={m.label}
                  className="inline-flex items-baseline gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1"
                >
                  <span className="font-heading text-xs font-bold text-slate-900">{m.value}</span>
                  <span className="text-[10px] text-slate-500">{m.label}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* Close button — rendered LAST and at a very high z-index so the
              layoutId morph (which lifts the card's stacking context during
              the animation) can never cover it. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project"
            className="absolute right-5 top-5 z-[200] inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-lg transition-colors hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default ProjectExpansionOverlay;
