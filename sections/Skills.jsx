"use client";
import { motion } from "framer-motion";

export default function Skills({ skills = [] }) {
  return (
    <section id="skills" className="relative z-10 px-6 py-20 md:px-14 md:py-28">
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
                02 // Capabilities
              </div>
              <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
                Core <span className="italic text-zinc-500">Skills</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {skills.map((skill, i) => (
              <div
                key={skill._id || i}
                className="group rounded-2xl border border-black/10 bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.025)]"
              >
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-lg font-bold tracking-tight text-[#111111] group-hover:text-[#E62429] transition-colors">
                    {skill.title}
                  </h3>
                  <span className="font-serif italic text-xl text-zinc-500">
                    {skill.percentage}%
                  </span>
                </div>

                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="h-full bg-[#111111] group-hover:bg-[#E62429] transition-colors rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
