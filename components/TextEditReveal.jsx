"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CURSOR_PALETTE = {
  violet: { bg: "#8B5CF6", border: "#A78BFA", tint: "rgba(139,92,246,0.16)", text: "#ffffff" },
  pink: { bg: "#EC4899", border: "#F472B6", tint: "rgba(236,72,153,0.16)", text: "#ffffff" },
  sky: { bg: "#38BDF8", border: "#7DD3FC", tint: "rgba(56,189,248,0.16)", text: "#050507" },
  amber: { bg: "#F59E0B", border: "#FBBF24", tint: "rgba(245,158,11,0.16)", text: "#050507" },
  emerald: { bg: "#10B981", border: "#34D399", tint: "rgba(16,185,129,0.16)", text: "#050507" },
  orange: { bg: "#F97316", border: "#FB923C", tint: "rgba(249,115,22,0.16)", text: "#ffffff" },
};

/**
 * Figma / Agentic-build style text & frame reveal:
 * - Replays on every page reload and every time you scroll/navigate to a section
 * - Draws a crisp selection bounding box with 4 corner handles + frame tag
 * - mode="text": wipes text in with a glowing edit-caret + multiplayer cursor pill
 * - mode="frame": snaps cards, buttons, stats & images in with a designer frame + cursor pill
 * - Re-shows selection frame subtly on hover
 */
export default function TextEditReveal({
  children,
  label = "Edit",
  color = "sky",
  delay = 0,
  duration = 1.15,
  immediate = false,
  mode = "text",
  className = "",
  as = "span",
  showCaret = true,
  cursorPosition = "bottom-right",
}) {
  const [hovered, setHovered] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    const onReplay = () => setReplayKey((k) => k + 1);
    window.addEventListener("portfolio:replay", onReplay);

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("portfolio:replay", onReplay);
    };
  }, []);

  const palette = CURSOR_PALETTE[color] || CURSOR_PALETTE.sky;

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const triggerProps = immediate
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: false, amount: 0.2 } };

  const totalWindow = duration + 0.85;
  const cursorStart =
    cursorPosition === "top-left"
      ? { x: -44, y: -26, opacity: 0, scale: 0.85 }
      : { x: 44, y: 24, opacity: 0, scale: 0.85 };

  const cursorPosClass =
    cursorPosition === "top-left"
      ? "-top-6 left-2"
      : "-bottom-6 right-2";

  return (
    <motion.span
      key={replayKey}
      {...triggerProps}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-block max-w-full ${className}`}
    >
      {/* Selection Bounding Box + 4 Corner Handles + Top-Left Frame Tag */}
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, scale: 0.97 },
          visible: {
            opacity: [0, 1, 1, 0],
            scale: [0.97, 1, 1, 1],
            transition: {
              duration: totalWindow,
              delay,
              times: [0, 0.1, 0.82, 1],
              ease: "easeOut",
            },
          },
        }}
        animate={hovered ? { opacity: 1, scale: 1 } : undefined}
        style={{
          borderColor: palette.border,
          backgroundColor: palette.tint,
        }}
        className="pointer-events-none absolute -inset-x-2 -inset-y-1 border-[1.5px] rounded-[4px] z-20"
      >
        <span
          style={{ backgroundColor: palette.bg, color: palette.text }}
          className="absolute -top-5 left-0 px-1.5 py-[1px] rounded-t text-[9px] font-bold uppercase tracking-[0.12em] leading-tight whitespace-nowrap shadow-sm"
        >
          {label}
        </span>

        <span
          style={{ borderColor: palette.bg }}
          className="absolute -top-[4px] -left-[4px] h-2 w-2 bg-white border-[1.5px]"
        />
        <span
          style={{ borderColor: palette.bg }}
          className="absolute -top-[4px] -right-[4px] h-2 w-2 bg-white border-[1.5px]"
        />
        <span
          style={{ borderColor: palette.bg }}
          className="absolute -bottom-[4px] -left-[4px] h-2 w-2 bg-white border-[1.5px]"
        />
        <span
          style={{ borderColor: palette.bg }}
          className="absolute -bottom-[4px] -right-[4px] h-2 w-2 bg-white border-[1.5px]"
        />
      </motion.span>

      {/* Content Reveal (Text wipe or Frame snap) */}
      <motion.span
        variants={
          mode === "frame"
            ? {
                hidden: { opacity: 0.25, scale: 0.96 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: {
                    duration: Math.min(duration, 0.85),
                    delay: delay + 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }
            : {
                hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.2 },
                visible: {
                  clipPath: "inset(0 0% 0 0)",
                  opacity: 1,
                  transition: {
                    duration,
                    delay: delay + 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }
        }
        className="relative block"
      >
        {children}
      </motion.span>

      {/* Sweeping Glowing Edit Caret */}
      {mode === "text" && showCaret && (
        <motion.span
          aria-hidden="true"
          variants={{
            hidden: { left: "0%", opacity: 0 },
            visible: {
              left: ["0%", "100%", "100%"],
              opacity: [0, 1, 1, 0],
              transition: {
                duration: duration + 0.4,
                delay: delay + 0.12,
                times: [0, 0.72, 0.9, 1],
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          style={{
            backgroundColor: palette.bg,
            boxShadow: `0 0 12px ${palette.bg}`,
          }}
          className="pointer-events-none absolute -top-1 -bottom-1 w-[2.5px] rounded-full z-30"
        />
      )}

      {/* Floating Multiplayer Cursor Pill */}
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: cursorStart,
          visible: {
            x: [cursorStart.x, 0, -16, 8],
            y: [cursorStart.y, 0, -4, 10],
            opacity: [0, 1, 1, 0],
            scale: [0.85, 1, 1, 0.92],
            transition: {
              duration: totalWindow,
              delay,
              times: [0, 0.15, 0.8, 1],
              ease: "easeOut",
            },
          },
        }}
        className={`pointer-events-none absolute ${cursorPosClass} z-30 inline-flex items-center gap-1 select-none`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] -mt-2"
        >
          <path
            d="M2 1.5L13.5 7.5L8 9L5.5 14.5L2 1.5Z"
            fill={palette.bg}
            stroke="#ffffff"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{ backgroundColor: palette.bg, color: palette.text }}
          className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-[0.12em] shadow-lg whitespace-nowrap"
        >
          {label}
        </span>
      </motion.span>
    </motion.span>
  );
}
