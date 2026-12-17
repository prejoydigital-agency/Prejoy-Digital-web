import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useSpring, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

export interface ExpandButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "orange" | "primary" | "secondary";
  size?: "lg" | "sm" | "hero";
  className?: string;
}

/**
 * PixelArrow — a blocky, pixel-art arrow glyph (no outline).
 */
function PixelArrow({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const dots: [number, number][] = [
    [5, 0],
    [6, 1],
    [7, 2],
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 3],
    [4, 3],
    [5, 3],
    [6, 3],
    [7, 3],
    [8, 3],
    [7, 4],
    [6, 5],
    [5, 6],
  ];

  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 26 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {dots.map(([col, row], idx) => (
        <rect
          key={idx}
          x={col * 3}
          y={row * 3}
          width="2.15"
          height="2.15"
          rx="0.45"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

/**
 * ExpandButton
 * Gradient button. On hover a white box springs open from the arrow
 * side (right → left) filling the button, text turns dark, and the pixel
 * arrow shifts right. Geometry is driven by a damped spring (framer-motion);
 * color cross-fades via CSS.
 *
 * Uniform geometry across the entire site:
 *   250px wide × 50px tall, 14px / 500-weight text, 8px corner radius.
 * The expand animation ONLY runs on desktop (lg+, ≥1024px) — on tablet and
 * mobile the button stays in its rest state for a clean, predictable tap
 * target. No sound effects.
 * Honors prefers-reduced-motion (stiffens the spring).
 */
export function ExpandButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "orange",
  size = "lg",
  className = "",
}: ExpandButtonProps) {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const [containerW, setContainerW] = useState(0);

  // Compact geometry for small phones (iPhone SE / 320–379px) so two CTAs
  // still fit side by side instead of stacking.
  const [arrowSize, setArrowSize] = useState(42);

  const isHero = size === "hero";

  // Desktop-only animation gate (lg breakpoint = 1024px).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setIsDesktop(mq.matches);
      if (!mq.matches) setHovered(false);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Small-screen arrow-box sizing (drives both the rest box and the spring).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const tiny = window.matchMedia("(max-width: 339px)");
    const small = window.matchMedia("(max-width: 419px)");
    const update = () => setArrowSize(tiny.matches ? 28 : small.matches ? 34 : 42);
    update();
    tiny.addEventListener("change", update);
    small.addEventListener("change", update);
    return () => {
      tiny.removeEventListener("change", update);
      small.removeEventListener("change", update);
    };
  }, []);

  // Measure the button so the expanding box can spring to the exact width.
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setContainerW(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Exact (non-%) geometry — button is 50px tall with 4px padding all around,
  // so the inner arrow box is a fixed 42px × 42px (smaller on tiny phones).
  const PAD = 4;
  const ARROW = arrowSize;

  const heightClass = "h-[50px] max-[419px]:h-[46px] max-[339px]:h-[44px]";
  // Every button sizes to its text content (auto width) — no fixed width.
  const minWClass = "min-w-0 w-auto";
  // Extra padding on the left side of the button text.
  const padText =
    "pl-[16px] pr-[10px] text-[14px] max-[419px]:pl-[12px] max-[419px]:pr-[8px] max-[419px]:text-[12.5px] max-[339px]:pl-[8px] max-[339px]:pr-[4px] max-[339px]:text-[11px]";
  const radiusClass = "rounded-[8px]";
  const innerRadiusClass = "rounded-[6px]";

  const gradient = {
    orange: "linear-gradient(90deg, var(--btn-orange-from) 0%, var(--btn-orange-to) 100%)",
    primary: "linear-gradient(90deg, var(--btn-primary-from) 0%, var(--btn-primary-to) 100%)",
    secondary: "linear-gradient(90deg, var(--btn-secondary-from) 0%, var(--btn-secondary-to) 100%)",
  }[variant];

  const arrowColorRest: Record<string, string> = {
    orange: "var(--btn-icon-rest)",
    primary: "var(--btn-icon-rest)",
    secondary: "var(--btn-icon-rest)",
  };

  const arrowColorHover: Record<string, string> = {
    orange: "var(--btn-orange-from)",
    primary: "var(--btn-primary-from)",
    secondary: "var(--btn-secondary-to)",
  };

  // Damped spring driving the expand progress (0 = rest, 1 = hovered).
  const springConfig = reduce
    ? { stiffness: 500, damping: 50, mass: 0.4 }
    : { stiffness: 320, damping: 22, mass: 0.6 };
  const progress = useSpring(0, springConfig);

  useEffect(() => {
    progress.set(hovered ? 1 : 0);
  }, [hovered, progress]);

  const fullW = Math.max(containerW - PAD * 2, ARROW);
  const boxWidth: MotionValue<number> = useTransform(progress, [0, 1], [ARROW, fullW]);
  const textX: MotionValue<number> = useTransform(progress, [0, 1], [0, 4]);
  const arrowX: MotionValue<number> = useTransform(progress, [0, 1], [0, 2]);

  const sharedStyle: React.CSSProperties = {
    background: gradient,
    padding: `${PAD}px`,
  };

  const sharedClasses = `relative inline-flex cursor-pointer items-center justify-between overflow-hidden shadow-[0_10px_28px_-8px_rgba(254,72,0,0.42)] transition-transform duration-300 ease-out active:scale-[0.985] focus:outline-none disabled:opacity-50 disabled:pointer-events-none ${heightClass} ${minWClass} ${radiusClass} ${className}`;

  const interactionProps = {
    onMouseEnter: () => {
      if (isDesktop) setHovered(true);
    },
    onMouseLeave: () => setHovered(false),
    onFocus: () => {
      if (isDesktop) setHovered(true);
    },
    onBlur: () => setHovered(false),
  };

  const inner = (
    <>
      {/* Expanding white box — springs open from the arrow side (right → left).
          Exact px positioning (no %), fixed 4px inset on all sides. */}
      <motion.span
        aria-hidden="true"
        style={{ width: boxWidth }}
        className={`pointer-events-none absolute top-[4px] right-[4px] bottom-[4px] bg-[var(--btn-fill)] ${innerRadiusClass}`}
      />

      {/* Button text — slides right with the spring; color cross-fades via CSS */}
      <motion.span
        style={{ x: textX }}
        className={`relative z-10 ${padText} font-heading font-medium tracking-[-0.01em] whitespace-nowrap select-none transition-colors duration-300 ${
          hovered ? "text-[var(--btn-text-hover)]" : "text-[var(--btn-text-rest)]"
        }`}
      >
        {children}
      </motion.span>

      {/* Pixel arrow — shifts right with the spring; color cross-fades via CSS.
          Arrow box uses inline styles for exact px sizing (dynamic Tailwind
          classes like h-[42px] built from a variable are not detected by the
          JIT scanner, which previously left the arrow with zero size). */}
      <motion.span
        aria-hidden="true"
        style={{
          x: arrowX,
          color: hovered ? arrowColorHover[variant] : arrowColorRest[variant],
        }}
        className="relative z-10 flex shrink-0 items-center justify-center transition-colors duration-300"
      >
        <span
          className="flex items-center justify-center"
          style={{ height: `${ARROW}px`, width: `${ARROW}px` }}
        >
          <PixelArrow />
        </span>
      </motion.span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={containerRef as React.Ref<HTMLAnchorElement>}
        to={to as any}
        className={sharedClasses}
        style={sharedStyle}
        onClick={onClick}
        {...interactionProps}
      >
        {inner}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={containerRef as React.Ref<HTMLAnchorElement>}
        href={href}
        className={sharedClasses}
        style={sharedStyle}
        onClick={onClick}
        {...interactionProps}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={containerRef as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={sharedClasses}
      style={sharedStyle}
      {...interactionProps}
    >
      {inner}
    </button>
  );
}

export default ExpandButton;
