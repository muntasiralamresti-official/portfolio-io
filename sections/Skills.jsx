"use client";
import { motion } from "framer-motion";
import TextEditReveal from "@/components/TextEditReveal";

export default function Skills({ skills = [] }) {
  return (
    <section
      id="skills"
      className="relative z-10 bg-[#F4F4F2] text-[#111111] rounded-t-[36px] md:rounded-t-[56px] px-6 pt-20 pb-28 md:px-14 md:pt-28 md:pb-36"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center mb-16">
          <TextEditReveal label="Skills" color="violet" duration={0.7}>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center font-black uppercase tracking-[-0.04em] text-[clamp(3.2rem,9vw,7rem)] leading-none text-[#111111]"
            >
              SKILLS
            </motion.h2>
          </TextEditReveal>
        </div>

        <div className="divide-y divide-black/15 border-t border-b border-black/15">
          {skills.map((skill, i) => {
            const num = String(i + 1).padStart(2, "0");
            return (
              <motion.div
                key={skill._id || i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-8"
              >
                <div className="md:col-span-2 font-black text-4xl md:text-5xl tracking-tight text-zinc-400 group-hover:text-[#111111] transition-colors">
                  {num}
                </div>

                <div className="md:col-span-5">
                  <TextEditReveal label={`Skill ${num}`} color="orange" delay={i * 0.06} duration={0.7}>
                    <h3 className="text-xl md:text-2xl font-extrabold uppercase tracking-tight text-[#111111]">
                      {skill.title}
                    </h3>
                  </TextEditReveal>
                </div>

                <div className="md:col-span-5 flex items-center gap-4">
                  <div className="h-2.5 flex-1 bg-black/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full pill-gradient"
                    />
                  </div>
                  <span className="text-sm font-black tabular-nums text-[#111111] w-11 text-right">
                    {skill.percentage}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
