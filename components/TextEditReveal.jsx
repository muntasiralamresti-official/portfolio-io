"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CURSOR_PALETTE = {
  violet: { bg: "#8B5CF6", border: "rgba(139,92,246,0.75)", tint: "rgba(139,92,246,0.12)", text: "#ffffff" },
  pink: { bg: "#EC4899", border: "rgba(236,72,153,0.75)", tint: "rgba(236,72,153,0.12)", text: "#ffffff" },
  sky: { bg: "#38BDF8", border: "rgba(56,189,248,0.8)", tint: "rgba(56,189,248,0.12)", text: "#050507" },
  amber: { bg: "#F59E0B", border: "rgba(245,158,11,0.8)", tint: "rgba(245,158,11,0.12)", text: "#050507" },
  emerald: { bg: "#10B981", border: "rgba(16,185,129,0.8)", tint: "rgba(16,185,129,0.12)", text: "#050507" },
  orange: { bg: "#F97316", border: "rgba(249,115,22,0.8)", tint: "rgba(249,115,22,0.12)", text: "#ffffff" },
};

/**
 * Figma / Agentic-build style text add & edit reveal:
 * - Draws a brief selection bounding box with 4 corner handles
 * - Reveals text with a sweeping edit-caret & subtle selection tint
 * - Glides a colored multiplayer cursor pill over the text as it enters
 * - Settles cleanly without altering the underlying layout or UI
 */
export default function TextEditReveal({
  children,
  label = "Edit",
  color = "sky",
  delay = 0,
  duration = 0.75,
  immediate = false,
  className = "",
  as = "div",
  showCaret = true,
  cursorPosition = "bottom-right",
}) {
  const [done, setDone] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const palette = CURSOR_PALETTE[color] || CURSOR_PALETTE.sky;

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const triggerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.35 } };

  const cursorStart =
    cursorPosition === "top-left"
      ? { x: -36, y: -22, opacity: 0, scale: 0.85 }
      : { x: 34, y: 18, opacity: 0, scale: 0.85 };

  const cursorPosClass =
    cursorPosition === "top-left"
      ? "-top-5 -left-2"
      : "-bottom-4 -right-2";

  return (
    <motion.span
      {...triggerProps}
      onAnimationComplete={() => setDone(true)}
      className={`relative inline-block max-w-full ${className}`}
    >
      {/* Selection Bounding Box + Corner Handles */}
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, scale: 0.985 },
          visible: {
            opacity: [0, 1, 1, 0],
            scale: [0.985, 1, 1, 1],
            transition: {
              duration: duration + 0.65,
              delay,
              times: [0, 0.15, 0.78, 1],
              ease: "easeOut",
            },
          },
        }}
        style={{
          borderColor: palette.border,
          backgroundColor: palette.tint,
        }}
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 border rounded-[4px] z-20"
      >
        <span
          style={{ borderColor: palette.border }}
          className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 bg-white border"
        />
        <span
          style={{ borderColor: palette.border }}
          className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 bg-white border"
        />
        <span
          style={{ borderColor: palette.border }}
          className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 bg-white border"
        />
        <span
          style={{ borderColor: palette.border }}
          className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-white border"
        />
      </motion.span>

      {/* Text Wipe / Type-Reveal */}
      <motion.span
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.35 },
          visible: {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            transition: {
              duration,
              delay: delay + 0.08,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
        className="relative block"
      >
        {children}
      </motion.span>

      {/* Sweeping Edit Caret */}
      {showCaret && !done && (
        <motion.span
          aria-hidden="true"
          variants={{
            hidden: { left: "0%", opacity: 0 },
            visible: {
              left: ["0%", "100%", "100%"],
              opacity: [0, 1, 1, 0],
              transition: {
                duration: duration + 0.35,
                delay: delay + 0.08,
                times: [0, 0.72, 0.9, 1],
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          style={{ backgroundColor: palette.bg }}
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] z-30 shadow-[0_0_8px_currentColor]"
        />
      )}

      {/* Floating Multiplayer Cursor Pill */}
      {!done && (
        <motion.span
          aria-hidden="true"
          variants={{
            hidden: cursorStart,
            visible: {
              x: [cursorStart.x, 0, 0, 10],
              y: [cursorStart.y, 0, 0, 8],
              opacity: [0, 1, 1, 0],
              scale: [0.85, 1, 1, 0.92],
              transition: {
                duration: duration + 0.65,
                delay,
                times: [0, 0.2, 0.78, 1],
                ease: "easeOut",
              },
            },
          }}
          className={`pointer-events-none absolute ${cursorPosClass} z-30 hidden sm:inline-flex items-center gap-1 select-none`}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] -mt-2"
          >
            <path
              d="M2 1.5L13.5 7.5L8 9L5.5 14.5L2 1.5Z"
              fill={palette.bg}
              stroke="#ffffff"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{ backgroundColor: palette.bg, color: palette.text }}
            className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.12em] shadow-md whitespace-nowrap"
          >
            {label}
          </span>
        </motion.span>
      )}
    </motion.span>
  );
}
