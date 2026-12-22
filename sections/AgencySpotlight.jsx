"use client";

import { motion } from "framer-motion";
import { Building2, Rocket, CheckCircle2 } from "lucide-react";
import TextEditReveal from "@/components/TextEditReveal";

export default function AgencySpotlight({ projectCount = 5 }) {
  const displayCount = Math.max(5, projectCount);

  return (
    <section className="relative z-20 -mt-10 bg-[#050507] text-white rounded-t-[36px] md:rounded-t-[56px] px-4 pt-20 pb-8 md:px-12 md:pt-24">
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[28px] md:rounded-[36px] border border-white/15 bg-[#0B0B10] p-8 md:p-12"
        >
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8B5CF6]/20 blur-[100px]" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-[#EC4899]/15 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Currently Working Under
              </div>

              <TextEditReveal label="Agency" color="emerald" duration={0.7}>
                <h2 className="font-black uppercase tracking-[-0.03em] text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[0.95] text-white">
                  CLICK2IT <span className="bg-gradient-to-r from-[#8B5CF6] via-[#EC4899] to-[#F97316] bg-clip-text text-transparent">BD</span>
                </h2>
              </TextEditReveal>

              <TextEditReveal label="Role · Edit" color="amber" delay={0.12} duration={0.75}>
                <p className="text-sm md:text-base leading-relaxed text-zinc-400 max-w-xl">
                  Developing high-performance web applications, modern client interfaces, and scalable
                  production systems under <span className="text-white font-semibold">CLICK2IT BD</span>.
                </p>
              </TextEditReveal>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 size={14} className="text-[#8B5CF6]" />
                  Agency &amp; Product Team
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#EC4899]" />
                  Production Delivery
                </span>
              </div>
            </div>

            {/* Right Stats */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <TextEditReveal label="Live Stat" color="pink" mode="frame" delay={0.18} duration={0.7} className="w-full">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
                  <div className="font-black text-4xl md:text-5xl bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                    {displayCount}+
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                    Projects Done
                  </p>
                </div>
              </TextEditReveal>

              <TextEditReveal label="Status" color="emerald" mode="frame" delay={0.28} duration={0.7} className="w-full">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
                  <div className="flex items-center justify-center gap-2 font-black text-4xl md:text-5xl text-white">
                    <Rocket size={32} className="text-[#F97316]" />
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-400">
                    Active &amp; Running
                  </p>
                </div>
              </TextEditReveal>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
