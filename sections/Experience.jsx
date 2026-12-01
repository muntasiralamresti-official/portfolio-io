"use client";
import { motion } from "framer-motion";

export default function Experience({ experiences = [] }) {
  return (
    <section id="experience" className="relative z-10 px-6 py-20 md:px-14 md:py-28">
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-12 flex items-end justify-between border-b border-black/15 pb-5">
            <div>
              <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#E62429] font-semibold">
                04 // Career &amp; Journey
              </div>
              <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
                Work &amp; <span className="italic text-zinc-500">Experience</span>
              </h2>
            </div>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <div
                key={exp._id || i}
                className="group rounded-2xl border border-black/10 bg-white p-7 md:p-9 shadow-[0_6px_24px_rgba(0,0,0,0.025)] hover:border-black/30 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#111111] group-hover:text-[#E62429] transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mt-1">
                      {exp.org}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {exp.current && (
                      <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-[#E62429]/10 text-[#E62429] font-semibold border border-[#E62429]/30">
                        Current
                      </span>
                    )}
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 bg-[#F6F6F4] px-3 py-1 rounded-full border border-black/10">
                      {exp.date}
                    </span>
                  </div>
                </div>

                <p className="text-zinc-600 text-sm leading-relaxed max-w-3xl">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
