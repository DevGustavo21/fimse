"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-lav pt-[108px]"
    >
      <div className="mx-auto max-w-editorial px-6 lg:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="pb-12 pt-16 lg:pb-16 lg:pt-24"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-base/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/70 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
              Asesoría Patrimonial Independiente · CNBV
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="heading mt-7 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] text-ink text-balance"
          >
            Hacemos la diferencia en{" "}
            <span className="text-indigo">Asesoría de Inversión</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-[16px] font-light leading-[1.75] text-muted"
          >
            Asesoría Patrimonial Independiente, S de RL de CV. Más de 30 años de
            experiencia en el Sector Financiero Global, al servicio de la
            preservación y el crecimiento de su patrimonio.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="#nosotros"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-indigo"
            >
              Conocer más
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.8}
              />
            </a>
            <a
              href="tel:8003751921"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-8 py-4 text-[13px] font-medium text-ink transition-colors duration-300 hover:border-ink/40"
            >
              800 375 1921
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mb-20 overflow-hidden rounded-t-[28px] shadow-soft lg:-mb-28"
        >
          <div
            className="aspect-[16/8] w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMG})` }}
            aria-hidden
          />
        </motion.div>
      </div>

      <div className="h-20 lg:h-28" aria-hidden />
    </section>
  );
}
