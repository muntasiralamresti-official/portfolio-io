"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 0.35], [0, -70]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, -40]);

  return (
    <section
      id="overview"
      className="relative min-h-[100svh] flex flex-col justify-between px-6 py-8 md:px-14 md:py-10 overflow-hidden"
    >
      {/* Top 3-Column Editorial Header */}
      <header className="relative z-20 mx-auto w-full max-w-[1380px]">
        <div className="grid grid-cols-3 items-center text-[11px] md:text-xs font-medium uppercase tracking-[0.22em] text-[#111111]/80">
          <span className="text-left">Strategy</span>
          <span className="text-center">Creativity</span>
          <span className="text-right">Identity</span>
        </div>

        {/* Subtle Secondary Anchor Bar */}
        <nav className="mt-4 flex flex-wrap items-center justify-center md:justify-end gap-5 text-[11px] uppercase tracking-[0.18em] text-zinc-500 border-t border-black/10 pt-3">
          <a href="#projects" className="hover:text-[#111111] transition-colors">Projects</a>
          <a href="#experience" className="hover:text-[#111111] transition-colors">Experience</a>
          <a href="#certificates" className="hover:text-[#111111] transition-colors">Certificates</a>
          <a href="#contact" className="hover:text-[#111111] transition-colors">Contact</a>
          <Link href="/admin" className="text-[#E62429] hover:underline font-semibold">Admin</Link>
        </nav>
      </header>

      {/* Main Editorial Poster Centerpiece */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1380px] pt-10 pb-8 md:pt-12 md:pb-6">
        {/* Architectural Framing Bracket behind the Portrait */}
        <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 w-[78%] max-w-[540px] h-[340px] md:h-[430px] border-t border-l border-r border-black/20 hidden sm:block" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
          {/* Left Column — Pill Handle + Bold Sans Statement */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start"
          >
            <a
              href="https://github.com/muntasiralamresti-official"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 text-xs font-medium text-[#111111] shadow-xs hover:border-black transition-colors mb-5"
            >
              <img
                src="/muntasir.png"
                alt="Muntasir"
                className="w-5 h-5 rounded-full object-cover grayscale"
              />
              <span>@muntasiralamresti</span>
            </a>

            <h1 className="text-[clamp(2.2rem,3.8vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#111111]">
              If your product
              <br />
              doesn&apos;t tell
              <br />a story,
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-zinc-600 max-w-xs">
              Muntasir Alam Resti — Full-Stack &amp; UI Engineer crafting fast interfaces, deliberate motion, and human-centered products.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#E62429] hover:-translate-y-0.5"
              >
                Enter the work
                <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="https://github.com/muntasiralamresti-official"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-black/20 bg-white/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-all hover:border-black"
              >
                <FaGithub size={14} />
                GitHub
                <ArrowUpRight size={13} className="opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Center Column — Portrait Subject */}
          <motion.div
            style={{ y: imageY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-1 lg:order-2 flex justify-center relative"
          >
            <div className="relative w-full max-w-[360px] md:max-w-[400px] aspect-[3/4] overflow-hidden rounded-t-[180px] rounded-b-2xl border border-black/15 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.08)]">
              <img
                src="/muntasir.png"
                alt="Muntasir Alam Resti"
                className="h-full w-full object-cover object-top grayscale-[0.15] contrast-[1.04] transition duration-700 hover:scale-[1.03] hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/90">
                <span>Dhaka · BD</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
                  Available
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column — High-Contrast Editorial Serif */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 order-3 flex flex-col items-start lg:items-start lg:pl-8"
          >
            <h2 className="font-serif text-[clamp(3rem,5.4vw,4.8rem)] font-normal leading-[0.95] tracking-[-0.02em] text-[#111111]">
              who
              <br />
              will
              <br />
              <span className="italic">listen?</span>
            </h2>

            <div className="mt-6 pt-5 border-t border-black/15 w-full max-w-xs">
              <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Current Focus
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#111111]">
                Build · Break · Refine — Next.js, Motion &amp; MongoDB Architecture.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Footer Strip */}
      <div className="relative z-20 mx-auto w-full max-w-[1380px] flex items-center justify-between pt-4 border-t border-black/10 text-[10px] uppercase tracking-[0.24em] text-zinc-500">
        <span>Interactive · Motion · Digital Craft</span>

        <div className="flex items-center gap-2.5 text-[#111111] font-bold tracking-[0.14em]">
          <span className="flex h-6 w-6 items-center justify-center bg-[#111111] text-white text-[11px] font-serif italic rounded-xs">
            M
          </span>
          <span className="leading-tight text-[9px]">
            MUNTASIR
            <br />
            DESIGNS
          </span>
        </div>
      </div>
    </section>
  );
}
