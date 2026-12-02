"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const MARQUEE_ITEMS = [
  "NEXT.JS",
  "REACT",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "POSTGRESQL",
  "FIREBASE",
  "DOCKER",
  "SWAGGER",
  "TAILWIND CSS",
  "FRAMER MOTION",
  "FIGMA UI/UX",
  "REST APIS",
  "GIT & GITHUB",
];

const PREVIEW_CARDS = [
  { img: "/shopora.png", title: "Shopora" },
  { img: "/perpl-x.png", title: "Purpl-x" },
  { img: "/Innovate.png", title: "Innovate" },
  { img: "/fashion-brand.png", title: "Fashion Brand" },
  { img: "/Elan-Estates.png", title: "Elan Estates" },
];

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const portraitY = useTransform(scrollYProgress, [0, 0.3], [0, -55]);
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, 30]);

  return (
    <section id="overview" className="relative bg-[#050507] text-white pt-6 pb-16 overflow-hidden">
      {/* Top Centered Navigation */}
      <nav className="relative z-30 mx-auto max-w-5xl px-6 flex flex-wrap items-center justify-center gap-6 md:gap-12 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#experience" className="hover:text-white transition-colors">Experience</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </nav>

      {/* Hero Headline + Overlapping Portrait */}
      <div className="relative mx-auto max-w-[1380px] px-4 md:px-10 pt-10 md:pt-14">
        <motion.h1
          style={{ y: titleY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center font-black uppercase leading-[0.88] tracking-[-0.04em] text-[clamp(3.3rem,11.5vw,10.5rem)] text-white select-none"
        >
          HI, I&apos;M MUNTASIR
        </motion.h1>

        {/* Centerpiece Grid overlapping bottom of Headline */}
        <div className="relative -mt-4 md:-mt-14 grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          {/* Left Bio */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="md:col-span-4 order-2 md:order-1 text-center md:text-left"
          >
            <p className="text-xs md:text-sm font-semibold uppercase leading-relaxed tracking-[0.06em] text-zinc-300 max-w-[270px] mx-auto md:mx-0">
              A Full-Stack &amp; UI Developer passionate about crafting bold &amp; memorable digital experiences.
            </p>
          </motion.div>

          {/* Center Portrait */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-4 order-1 md:order-2 flex justify-center relative"
          >
            <div className="pointer-events-none absolute inset-0 m-auto h-64 w-64 rounded-full bg-[#8B5CF6]/25 blur-[90px]" />
            <div className="relative w-64 sm:w-72 md:w-80 aspect-[4/5] rounded-[36px] overflow-hidden border border-white/15 bg-[#0D0D12] shadow-[0_30px_90px_rgba(139,92,246,0.22)]">
              <img
                src="/muntasir.png"
                alt="Muntasir Alam Resti"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Right Gradient CTA Pill */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="md:col-span-4 order-3 flex justify-center md:justify-end"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2.5 rounded-full pill-gradient px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_35px_rgba(236,72,153,0.45)] hover:scale-105 transition-transform"
            >
              Contact Me
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Marquee Tech Strip */}
      <div className="mt-16 border-y border-white/10 py-4 overflow-hidden bg-[#08080C]">
        <div className="animate-marquee flex items-center gap-12 px-6">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="text-sm md:text-base font-bold uppercase tracking-[0.22em] text-zinc-400 flex items-center gap-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Horizontal Showcase Strip */}
      <div className="mx-auto max-w-[1380px] px-4 md:px-10 mt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {PREVIEW_CARDS.map((card, i) => (
            <a
              key={i}
              href="#projects"
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#0D0D12]"
            >
              <img
                src={card.img}
                alt={card.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="text-xs font-bold uppercase tracking-wider text-white">{card.title}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
