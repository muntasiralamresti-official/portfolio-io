"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects({ projects = [] }) {
  return (
    <section id="projects" className="relative z-10 px-6 py-20 md:px-14 md:py-28">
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
                03 // Selected Works
              </div>
              <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
                Featured <span className="italic text-zinc-500">Projects</span>
              </h2>
            </div>
            <span className="hidden md:block text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              {projects.length} Works
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, i) => (
              <article
                key={proj._id || i}
                className="group flex flex-col rounded-2xl border border-black/10 bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-black/30 hover:-translate-y-1 transition-all duration-300"
              >
                {proj.image && (
                  <div className="relative h-52 w-full overflow-hidden border-b border-black/10 bg-zinc-100">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl text-[#111111] mb-2 group-hover:text-[#E62429] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-zinc-600 text-sm leading-relaxed mb-5 flex-1">
                    {proj.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(Array.isArray(proj.tech) ? proj.tech : (proj.tech || "").split(","))
                      .filter(Boolean)
                      .map((t, j) => (
                        <span
                          key={j}
                          className="text-[10px] uppercase tracking-[0.14em] text-zinc-700 bg-[#F6F6F4] px-2.5 py-1 rounded-full border border-black/10"
                        >
                          {t.trim()}
                        </span>
                      ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-black/10 text-xs font-semibold uppercase tracking-[0.14em]">
                    {proj.live ? (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#111111] hover:text-[#E62429] transition-colors"
                      >
                        Live Preview <ArrowUpRight size={14} />
                      </a>
                    ) : (
                      <span className="text-zinc-400">Design Case</span>
                    )}

                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-[#111111] transition-colors"
                      >
                        <FaGithub size={14} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
