"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import TextEditReveal from "@/components/TextEditReveal";

export default function Projects({ projects = [] }) {
  return (
    <section
      id="projects"
      className="relative z-20 bg-[#050507] text-white px-4 pt-12 pb-28 md:px-12 md:pt-16"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center mb-16">
          <TextEditReveal label="Projects" color="orange" duration={0.7}>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center font-black uppercase tracking-[-0.04em] text-[clamp(3.2rem,9vw,7rem)] leading-none outline-text"
            >
              PROJECTS
            </motion.h2>
          </TextEditReveal>
        </div>

        {/* Sticky Stacked Cards */}
        <div className="space-y-12 md:space-y-16">
          {projects.map((proj, i) => {
            const num = String(i + 1).padStart(2, "0");
            const techList = Array.isArray(proj.tech)
              ? proj.tech
              : (proj.tech || "").split(",").filter(Boolean);

            return (
              <div
                key={proj._id || i}
                style={{ top: `${72 + i * 16}px` }}
                className="sticky rounded-[28px] md:rounded-[34px] border border-white/15 bg-[#0B0B10] p-6 md:p-8 shadow-[0_-20px_60px_rgba(0,0,0,0.65)]"
              >
                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <span className="font-black text-3xl md:text-4xl text-white/90 tabular-nums">
                      {num}
                    </span>
                    <div>
                      <TextEditReveal label={`0${i + 1} · Edit`} color="sky" duration={0.55}>
                        <h3 className="text-lg md:text-2xl font-extrabold uppercase tracking-tight text-white">
                          {proj.title}
                        </h3>
                      </TextEditReveal>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {techList.map((t, j) => (
                          <span
                            key={j}
                            className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10"
                          >
                            {t.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-200 hover:bg-white hover:text-black transition-colors"
                      >
                        <FaGithub size={13} /> Code
                      </a>
                    )}
                    {proj.live && (
                      <TextEditReveal label="Live · Link" color="emerald" mode="frame" delay={0.15} duration={0.65}>
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-colors"
                        >
                          Live Project <ArrowUpRight size={13} />
                        </a>
                      </TextEditReveal>
                    )}
                  </div>
                </div>

                {/* Card Body: Image + Description */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {proj.image && (
                    <div className="lg:col-span-8 relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-black">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className={proj.image ? "lg:col-span-4" : "lg:col-span-12"}>
                    <p className="text-sm leading-relaxed text-zinc-400">{proj.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
