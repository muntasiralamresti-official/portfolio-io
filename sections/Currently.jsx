"use client";

import { motion } from "framer-motion";
import TextEditReveal from "@/components/TextEditReveal";

export default function Currently() {
  return (
    <section id="about" className="relative bg-[#050507] text-white px-6 py-24 md:py-36 overflow-hidden">
      {/* Decorative Floating Gradient Orbs (matching the 3D accents in the video) */}
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[4%] top-[28%] h-24 w-24 md:h-36 md:w-36 rounded-full bg-gradient-to-br from-zinc-400/30 to-zinc-800/10 blur-[2px] border border-white/10"
      />
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[5%] top-[22%] h-24 w-24 md:h-32 md:w-32 rounded-3xl bg-gradient-to-br from-[#8B5CF6]/40 to-[#6366F1]/10 border border-[#8B5CF6]/30 rotate-12"
      />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[8%] bottom-[16%] h-16 w-16 md:h-24 md:w-24 rounded-full bg-gradient-to-tr from-[#EC4899]/50 to-[#F43F5E]/20 blur-[1px]"
      />
      <motion.div
        animate={{ y: [0, 16, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[8%] bottom-[18%] h-20 w-20 md:h-28 md:w-28 rounded-full bg-gradient-to-tr from-[#A855F7]/40 to-[#EC4899]/20 border border-white/10"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <TextEditReveal label="About" color="sky" duration={0.7}>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-black uppercase tracking-[-0.03em] text-[clamp(3.2rem,9vw,7rem)] leading-none mb-8"
          >
            <span className="outline-text block sm:inline">ABOUT </span>
            <span className="text-white">ME</span>
          </motion.h2>
        </TextEditReveal>

        <TextEditReveal label="Copy · Edit" color="emerald" delay={0.12} duration={0.85} className="block mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto max-w-2xl text-sm md:text-lg font-semibold leading-relaxed text-zinc-300"
          >
            I&apos;m Muntasir Alam Resti — a Frontend &amp; Full-Stack Developer and UI/UX Designer
            from Dhaka, currently building web applications under CLICK2IT BD. I focus on clean
            code, fast interfaces, and user-first design across React, Next.js, and modern backend
            stacks.
          </motion.p>
        </TextEditReveal>

        <TextEditReveal label="Status" color="amber" delay={0.2} duration={0.6}>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm md:text-base font-bold text-white"
          >
            Open to impactful projects &amp; collaborations.
          </motion.p>
        </TextEditReveal>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ delay: 0.25 }}
          className="mt-8"
        >
          <TextEditReveal label="Connect · CTA" color="pink" mode="frame" delay={0.3} duration={0.7}>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full pill-gradient px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(139,92,246,0.45)] hover:scale-105 transition-transform"
            >
              Contact Me
            </a>
          </TextEditReveal>
        </motion.div>
      </div>
    </section>
  );
}
