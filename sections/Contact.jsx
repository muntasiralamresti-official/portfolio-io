"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const EMAIL = "muntasiralamresti@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 px-6 py-20 md:px-14 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-[1380px] rounded-3xl border border-black/15 bg-white px-6 py-16 text-center md:px-14 md:py-24 shadow-[0_20px_70px_rgba(0,0,0,0.04)]"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#F6F6F4] px-4 py-1.5 text-[10px] uppercase tracking-[0.26em] text-zinc-600 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
            Open for Collaborations
          </div>

          <h2 className="font-serif text-5xl md:text-7xl tracking-tight text-[#111111]">
            Let&apos;s <span className="italic text-[#E62429]">Connect</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
            Have a product, interface, or idea worth building? Let&apos;s craft something memorable together.
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#111111] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all hover:bg-[#E62429] hover:-translate-y-0.5"
          >
            <Mail size={16} />
            Send a Message
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={`mailto:${EMAIL}`}
            className="mt-5 block text-xs text-zinc-500 hover:text-[#111111] transition-colors md:text-sm"
          >
            {EMAIL}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
