"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function WebThreads() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <motion.div
        style={{ y: gridY }}
        className="absolute inset-0 editorial-grid opacity-80"
      />

      {/* Scroll-linked top editorial progress hairline */}
      <motion.div
        style={{ scaleX: lineScale }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[#111111] z-40"
      />

      {/* Soft studio vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(246,246,244,0.85)_100%)]" />
    </div>
  );
}
