"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import TextEditReveal from "@/components/TextEditReveal";
import {
  Bot,
  Code2,
  Gauge,
  Layout,
  MousePointerClick,
  PanelsTopLeft,
  Server,
  ShoppingCart,
  Workflow,
} from "lucide-react";
import { FaFigma } from "react-icons/fa6";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotionChange(onChange) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionPreference() {
  return false;
}

const SERVICES = [
  {
    number: "01",
    title: "Custom Website Development",
    description:
      "Modern, responsive and high-performing websites tailored to your business needs.",
    Icon: Layout,
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Pixel-perfect, interactive and responsive web experiences built with React.js and Next.js.",
    Icon: Code2,
  },
  {
    number: "03",
    title: "UI/UX & Web Design",
    description:
      "Clean, intuitive and user-focused interfaces designed to deliver exceptional digital experiences.",
    Icon: FaFigma,
  },
  {
    number: "04",
    title: "E-commerce Development",
    description:
      "Feature-rich online stores with product management, shopping experiences and business-focused functionality.",
    Icon: ShoppingCart,
  },
  {
    number: "05",
    title: "Admin Dashboard & CMS",
    description:
      "Custom management dashboards to control content, products, customers and business operations.",
    Icon: PanelsTopLeft,
  },
  {
    number: "06",
    title: "Landing Page Development",
    description:
      "Modern, conversion-focused landing pages designed to generate leads and promote products or services.",
    Icon: MousePointerClick,
  },
  {
    number: "07",
    title: "API Integration",
    description:
      "Seamlessly connect third-party APIs, payment gateways and external services with web applications.",
    Icon: Workflow,
  },
  {
    number: "08",
    title: "Website Deployment & Hosting",
    description:
      "Website deployment, domain configuration, hosting setup and server environment management.",
    Icon: Server,
  },
  {
    number: "09",
    title: "Website Maintenance & Optimization",
    description:
      "Ongoing website maintenance, bug fixes, performance improvements and technical updates.",
    Icon: Gauge,
  },
  {
    number: "10",
    title: "AI Chatbot Integration",
    description:
      "Integrate AI-powered chatbots and intelligent customer support solutions into modern websites.",
    Icon: Bot,
  },
];

export default function Services() {
  const shouldReduceMotion = useSyncExternalStore(
    subscribeToReducedMotionChange,
    getReducedMotionPreference,
    getServerReducedMotionPreference
  );

  return (
    <section
      id="services"
      className="relative z-10 bg-[#050507] px-4 py-20 text-white md:px-12 md:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#A78BFA]">
            How I can help
          </p>
          <TextEditReveal label="Services" color="violet" duration={0.7}>
            <h2 className="font-black uppercase leading-none tracking-[-0.04em] text-[clamp(3.2rem,9vw,7rem)]">
              SERVICES
            </h2>
          </TextEditReveal>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
            From the first idea to a production-ready product, I build digital
            experiences that look great and work beautifully.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map(({ number, title, description, Icon }, index) => (
            <motion.article
              key={number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              viewport={{ once: true }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group flex min-h-[260px] flex-col rounded-2xl border border-white/10 bg-[#0B0B10] p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#8B5CF6]/50 hover:shadow-[0_12px_42px_rgba(139,92,246,0.08)] motion-reduce:transition-none md:p-7 ${
                index === SERVICES.length - 1 ? "lg:col-start-2" : ""
              }`}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-semibold tabular-nums tracking-[0.16em] text-zinc-500">
                  {number}
                </span>
                <Icon
                  size={21}
                  aria-hidden="true"
                  strokeWidth={1.7}
                  className={`text-[#A78BFA] transition-[color,transform] duration-300 motion-reduce:transition-none ${
                    shouldReduceMotion ? "" : "group-hover:rotate-[-6deg] group-hover:scale-110"
                  }`}
                />
              </div>
              <h3 className="mb-3 min-h-[2.75rem] text-lg font-extrabold uppercase leading-tight tracking-tight text-white">
                <TextEditReveal label={`Service ${number}`} color="sky" delay={index * 0.04} duration={0.65}>
                  {title}
                </TextEditReveal>
              </h3>
              <p className="mt-auto text-sm leading-relaxed text-zinc-400">
                {description}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/10 motion-reduce:transform-none motion-reduce:transition-none"
          >
            Discuss a project
          </a>
        </div>
      </div>
    </section>
  );
}
