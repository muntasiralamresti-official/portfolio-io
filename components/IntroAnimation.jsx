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
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [handleComplete, onComplete]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F6F6F4] text-[#111111]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center px-6"
          >
            <p className="text-[11px] uppercase tracking-[0.38em] text-zinc-500 mb-4">
              Strategy · Creativity · Identity
            </p>
            <h1 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
              Muntasir Alam <span className="italic text-[#E62429]">Resti</span>
            </h1>
          </motion.div>

          <button
            onClick={handleComplete}
            className="absolute bottom-10 text-xs uppercase tracking-[0.25em] text-zinc-400 hover:text-[#111111] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
