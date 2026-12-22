"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TextEditReveal from "@/components/TextEditReveal";

const EMAIL = "muntasiralamresti@gmail.com";

const WORDMARK_COLORS = [
  "text-[#8B5CF6]",
  "text-[#EC4899]",
  "text-[#F97316]",
  "text-[#FACC15]",
  "text-[#38BDF8]",
  "text-[#34D399]",
  "text-[#A855F7]",
  "text-[#FB7185]",
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleMailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div id="contact" className="relative z-30 -mt-10">
      {/* Light Contact Sheet */}
      <section className="bg-[#F4F4F2] text-[#111111] rounded-t-[36px] md:rounded-t-[56px] px-6 py-20 md:px-14 md:py-28">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <TextEditReveal label="Contact" color="sky" duration={0.75}>
              <h2 className="font-black uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(3rem,7.5vw,5.8rem)] text-[#111111]">
                LET&apos;S
                <br />
                GET IN
                <br />
                TOUCH
              </h2>
            </TextEditReveal>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-block text-base md:text-lg font-bold text-[#7C3AED] hover:underline"
            >
              {EMAIL}
            </a>
          </motion.div>

          {/* Right Minimal Contact Form */}
          <motion.form
            onSubmit={handleMailSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-full border border-black/15 bg-white px-5 py-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#7C3AED] outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-full border border-black/15 bg-white px-5 py-3.5 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#7C3AED] outline-none"
              />
            </div>

            <textarea
              rows={4}
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full rounded-3xl border border-black/15 bg-white px-5 py-4 text-sm text-[#111111] placeholder:text-zinc-400 focus:border-[#7C3AED] outline-none resize-none"
            />

            <TextEditReveal label="Submit" color="pink" mode="frame" delay={0.15} duration={0.7} className="w-full">
              <button
                type="submit"
                className="w-full rounded-full border border-black/20 bg-white hover:bg-[#111111] hover:text-white py-3.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111111] transition-colors cursor-pointer"
              >
                Send
              </button>
            </TextEditReveal>
          </motion.form>
        </div>
      </section>

      {/* Bold Dark Footer with Giant Wordmark */}
      <footer className="bg-[#050507] text-white rounded-t-[36px] md:rounded-t-[48px] -mt-8 px-6 pt-14 pb-8 md:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-12 border-b border-white/10 text-xs">
            <div>
              <p className="text-lg font-black uppercase tracking-tight text-white">
                Muntasir
                <br />
                Alam Resti
              </p>
            </div>

            <div>
              <p className="uppercase tracking-[0.2em] text-zinc-500 font-bold mb-3">Socials</p>
              <div className="flex flex-col gap-1.5 text-zinc-300">
                <a
                  href="https://github.com/muntasiralamresti-official"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  GitHub <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white"
                >
                  Dribbble <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            <div>
              <p className="uppercase tracking-[0.2em] text-zinc-500 font-bold mb-3">Contact</p>
              <a href={`mailto:${EMAIL}`} className="text-zinc-300 hover:text-white block">
                {EMAIL}
              </a>
              <p className="text-zinc-500 mt-1">Dhaka, Bangladesh</p>
            </div>
          </div>

          {/* Giant Multi-Color Playful Wordmark */}
          <div className="pt-8 overflow-hidden select-none text-center">
            <TextEditReveal label="Brand · Wordmark" color="violet" mode="frame" duration={0.9}>
              <div className="font-black uppercase leading-[0.85] tracking-[-0.04em] text-[clamp(3.2rem,14vw,12rem)] flex justify-center">
                {"MUNTASIR".split("").map((char, idx) => (
                  <span key={idx} className={WORDMARK_COLORS[idx % WORDMARK_COLORS.length]}>
                    {char}
                  </span>
                ))}
              </div>
            </TextEditReveal>
          </div>
        </div>
      </footer>
    </div>
  );
}
