"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

export default function Certificates({ certificates = [] }) {
  return (
    <section id="certificates" className="relative z-10 px-6 py-20 md:px-14 md:py-28">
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
                05 // Credentials
              </div>
              <h2 className="font-serif text-4xl md:text-6xl tracking-tight text-[#111111]">
                Training &amp; <span className="italic text-zinc-500">Certificates</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {certificates.map((cert, i) => (
              <article
                key={cert._id || i}
                className="group rounded-2xl border border-black/10 bg-white overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:border-black/30 hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {cert.image && (
                  <div className="relative h-56 w-full overflow-hidden border-b border-black/10 bg-zinc-100">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#111111] bg-[#F6F6F4] px-3 py-1 rounded-full border border-black/10 font-semibold">
                      <Award size={12} className="text-[#E62429]" />
                      {cert.issuer}
                    </span>
                    <span className="text-xs font-medium text-zinc-500">{cert.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl text-[#111111] mb-2 group-hover:text-[#E62429] transition-colors">
                    {cert.title}
                  </h3>

                  {cert.desc && (
                    <p className="text-zinc-600 text-sm leading-relaxed mb-6">{cert.desc}</p>
                  )}

                  {cert.certificateUrl && (
                    <a
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] hover:text-[#E62429] transition-colors pt-4 border-t border-black/10"
                    >
                      Verify Credential <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
