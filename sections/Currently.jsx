"use client";

import { motion } from "framer-motion";

const items = [
  {
    code: "01",
    title: "Building",
    text: "Next-generation web applications with Next.js, Framer Motion and interaction-first thinking.",
    signal: "ACTIVE",
  },
  {
    code: "02",
    title: "Learning",
    text: "Going deeper into WebGL, Three.js and scalable full-stack architecture without losing the human layer.",
    signal: "EVOLVING",
  },
  {
    code: "03",
    title: "Open To",
    text: "Full-time roles, freelance projects and collaborations where design and engineering push each other.",
    signal: "AVAILABLE",
  },
];

export default function Currently() {
  return (
    <section className="relative px-6 py-20 md:px-14 md:py-28">
      <div className="mx-auto max-w-[1380px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex items-end justify-between border-b border-black/15 pb-5"
        >
          <div>
            <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#E62429] font-semibold">
              01 // Status
            </div>
            <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
              Right <span className="italic text-zinc-500">Now</span>
            </h2>
          </div>
          <div className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-zinc-500 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E62429]" />
            Signal Active
          </div>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-black/10 bg-white p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-black/30 transition-all duration-300"
            >
              <div className="flex min-h-[220px] flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  <span>{item.code} / Focus</span>
                  <span className="flex items-center gap-1.5 text-zinc-600 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E62429]" />
                    {item.signal}
                  </span>
                </div>

                <div className="my-6">
                  <h3 className="font-serif text-3xl text-[#111111] group-hover:text-[#E62429] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.text}</p>
                </div>

                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  <span className="h-px w-8 bg-black/20 transition-all duration-300 group-hover:w-14 group-hover:bg-[#E62429]" />
                  In Progress
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
