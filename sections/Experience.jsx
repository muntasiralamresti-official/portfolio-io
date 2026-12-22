"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import TextEditReveal from "@/components/TextEditReveal";

export default function Experience({ experiences = [] }) {
  return (
    <section id="experience" className="relative z-20 bg-[#050507] text-white px-4 py-20 md:px-12 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <TextEditReveal label="Experience" color="violet" duration={0.7}>
            <h2 className="font-black uppercase tracking-[-0.03em] text-[clamp(2.5rem,7vw,5.2rem)] leading-none text-white">
              WORK &amp; <span className="outline-text">EXPERIENCE</span>
            </h2>
          </TextEditReveal>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp._id || i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-white/15 bg-[#0B0B10] p-6 md:p-7 flex flex-col justify-between hover:border-[#8B5CF6]/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A78BFA] bg-[#8B5CF6]/15 px-3 py-1 rounded-full border border-[#8B5CF6]/30">
                    <Briefcase size={12} />
                    {exp.date}
                  </span>
                  {exp.current && (
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                      Current
                    </span>
                  )}
                </div>

                <TextEditReveal label={`Role 0${i + 1}`} color="amber" delay={i * 0.06} duration={0.75}>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight text-white mb-1">
                    {exp.title}
                  </h3>
                </TextEditReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400 mb-4">
                  {exp.org}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                <p className="text-sm leading-relaxed text-zinc-400">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
