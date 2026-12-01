"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  const handleComplete = useCallback(() => {
    sessionStorage.setItem("hasSeenIntro", "true");
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    setMounted(true);
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (hasSeenIntro) {
      setIsVisible(false);
      if (onComplete) onComplete();
    } else {
      const timer = setTimeout(() => {
        handleComplete();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [handleComplete, onComplete]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="text-center px-6"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-zinc-500 mb-3">
              Portfolio Experience
            </p>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight text-white">
              Muntasir <span className="text-[#8B5CF6]">.</span>
            </h1>
          </motion.div>

          <button
            onClick={handleComplete}
            className="absolute bottom-10 text-xs uppercase tracking-[0.25em] text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
