"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function WebThreads() {
  const { scrollYProgress } = useScroll();
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden="true">
      <motion.div
        style={{ scaleX: lineScale }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left pill-gradient"
      />
    </div>
  );
}
