"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import TextEditReveal from "@/components/TextEditReveal";

export default function Certificates({ certificates = [] }) {
  return (
    <section id="certificates" className="relative z-20 bg-[#050507] text-white px-4 pt-8 pb-28 md:px-12 md:pb-36">
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <TextEditReveal label="Verified" color="pink" duration={0.7}>
            <h2 className="font-black uppercase tracking-[-0.03em] text-[clamp(2.5rem,7vw,5.2rem)] leading-none text-white">
              CERTIFICATES
            </h2>
          </TextEditReveal>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <motion.article
              key={cert._id || i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-2xl border border-white/15 bg-[#0B0B10] overflow-hidden flex flex-col hover:border-[#EC4899]/50 transition-colors"
            >
              {cert.image && (
                <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-black">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-6 md:p-7 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                    <Award size={12} className="text-[#EC4899]" />
                    {cert.issuer}
                  </span>
                  <span className="text-xs font-bold text-zinc-400">{cert.year}</span>
                </div>

                <TextEditReveal label={`Cert 0${i + 1}`} color="emerald" delay={i * 0.08} duration={0.75}>
                  <h3 className="text-xl font-extrabold uppercase tracking-tight text-white mb-2">
                    {cert.title}
                  </h3>
                </TextEditReveal>

                {cert.desc && (
                  <p className="text-sm leading-relaxed text-zinc-400 mb-5">{cert.desc}</p>
                )}

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A78BFA] hover:text-white transition-colors pt-4 border-t border-white/10"
                  >
                    Verify Credential <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
