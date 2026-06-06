"use client";

import {
  ArrowUpRight,
  BadgeCheck,
  Eye,
  Globe,
  Lock,
  ShieldCheck,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { Reveal } from "./SmoothScroll";
import DownloadList from "./analisis/DownloadList";
import type { Boletin } from "@/lib/analisis";

const ANALISIS_IMG_1 =
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80";
const ANALISIS_IMG_2 =
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=1200&q=80";
const CTA_IMG =
  "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=1200&q=80";

/* ------------------------------------------------------ INTRO + STATS */
const STATS = [
  { value: "30+", label: "Años de experiencia" },
  { value: "2009", label: "Año de fundación" },
  { value: "3", label: "Primeras independientes" },
  { value: "100%", label: "Asesoría independiente" },
];

export function IntroStats() {
  return (
    <section id="nosotros" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 py-24 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="label text-indigo">Nosotros</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading mt-5 text-[clamp(1.7rem,3.2vw,2.5rem)] text-ink text-balance">
                Somos una firma de asesoría patrimonial independiente que ofrece
                acceso a estrategias de inversión de grado institucional,
                regulada ante la CNBV.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <Reveal delay={0.1}>
              <p className="text-[16px] font-light leading-[1.8] text-muted">
                Fundada en 2009, FIMSE reúne a un equipo de asesores certificados
                con más de 30 años de experiencia en el Sector Financiero Global.
                Somos una de las tres primeras instituciones financieras
                independientes registradas ante la CNBV, con un compromiso
                absoluto con la transparencia y la mejor práctica institucional.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-base px-6 py-7 text-center transition-shadow duration-500 hover:shadow-card"
              >
                <p className="heading text-[clamp(2rem,4vw,2.75rem)] text-ink">
                  {s.value}
                </p>
                <p className="mt-2 text-[13px] font-light text-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- OPORTUNIDADES */
const CARDS = [
  {
    icon: UserRound,
    title: "Atención Personalizada",
    desc: "Estrategias diseñadas a la medida de sus objetivos patrimoniales y su horizonte de inversión, con un asesor dedicado.",
  },
  {
    icon: Eye,
    title: "Transparencia",
    desc: "Información clara y oportuna en cada decisión, sin conflictos de interés. Usted siempre sabe dónde está su patrimonio.",
  },
  {
    icon: TrendingUp,
    title: "Mejor perspectiva de Rendimientos",
    desc: "Análisis profundo de mercados globales para optimizar el rendimiento ajustado al riesgo de su portafolio.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad",
    desc: "Operación regulada ante la CNBV bajo los más altos estándares institucionales y de cumplimiento.",
  },
];

export function Oportunidades() {
  return (
    <section id="servicios" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 pb-24 lg:px-8 lg:pb-28">
        <Reveal>
          <p className="label text-center text-indigo">Por qué FIMSE</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="heading mx-auto mt-5 max-w-2xl text-center text-[clamp(1.9rem,4vw,3rem)] text-ink text-balance">
            Principios que definen nuestra asesoría
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={(i % 2) * 0.08} className="group">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover lg:p-10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                    <Icon
                      className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                      strokeWidth={1.6}
                    />
                  </div>
                  <h3 className="heading mt-6 text-xl text-ink">{c.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] font-light leading-[1.7] text-muted">
                    {c.desc}
                  </p>
                  <a
                    href="#contacto"
                    className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-indigo transition-colors hover:text-ink"
                  >
                    Conocer más
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- BANDA ÍNDIGO */
const PILLARS = [
  {
    icon: Globe,
    title: "Experiencia Global",
    desc: "Más de 30 años de trayectoria en el Sector Financiero Global respaldan cada recomendación.",
  },
  {
    icon: Lock,
    title: "Confidencialidad",
    desc: "Manejo riguroso y discreto de su información financiera y personal en todo momento.",
  },
  {
    icon: BadgeCheck,
    title: "Certidumbre",
    desc: "Un asesor independiente que responde únicamente a sus intereses, registrado ante la CNBV.",
  },
];

export function Banda() {
  return (
    <section id="normatividad" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 lg:px-8">
        <div className="overflow-hidden rounded-[28px] bg-indigo px-7 py-16 lg:px-16 lg:py-20">
          <Reveal>
            <h2 className="heading max-w-2xl text-[clamp(1.6rem,3.2vw,2.4rem)] text-white">
              Asesoría patrimonial independiente, regulada ante la CNBV y
              miembro de AMAI.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.1} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20">
                    <Icon className="h-7 w-7 text-white" strokeWidth={1.2} />
                  </div>
                  <h3 className="heading mt-6 text-lg text-white">{p.title}</h3>
                  <p className="mx-auto mt-3 max-w-xs text-[14px] font-light leading-[1.7] text-white/70">
                    {p.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-12 text-center text-[12px] font-light text-white/50">
              RAI 30003-001-(13859)-21/08/2015 · Registrados ante la Comisión
              Nacional Bancaria y de Valores.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- INFORMACIÓN CORPORATIVA */
const FIMSE_BASE = "https://www.fimse.com";

const CORPORATIVO: Boletin[] = [
  {
    title: "FIMSE · Presentación corporativa (Español)",
    name: "FIMSE VERSION ESPAÑOL.pdf",
    size: "1.4 MB",
    href: `${FIMSE_BASE}/app/download/8165049462/FIMSE+VERSION+ESPA%C3%91OL.pdf?t=1687384263`,
  },
  {
    title: "FIMSE · Corporate Presentation (English)",
    name: "FIMSE ENGLISH VERSION.pdf",
    size: "1.3 MB",
    href: `${FIMSE_BASE}/app/download/8165049562/FIMSE+ENGLISH+VERSION.pdf?t=1687384285`,
  },
  {
    title: "FIMSE · Díptico",
    name: "FIMSE DIPTICO.pdf",
    size: "485.5 KB",
    desc: "Presentación versión díptico.",
    href: `${FIMSE_BASE}/app/download/8259420962/FIMSE+DIPTICO.pdf?t=1759779408`,
  },
  {
    title: "AMAI · Presentación",
    name: "Presentación AMAI mayo 2025.pdf",
    size: "4.0 MB",
    href: `${FIMSE_BASE}/app/download/8259426762/Presentaci%C3%B3n_AMAImayo2025+%284%29.pdf?t=1759779119`,
  },
  {
    title: "AMAI · ¿Sabes quién cuida tus inversiones?",
    name: "SABES QUIEN CUIDA TUS INVERSIONES AMAI JULIO 2025.pdf",
    size: "282.9 KB",
    desc: "Información de interés · AMAI, julio 2025.",
    href: `${FIMSE_BASE}/app/download/8259426862/SABES+QUIEN+CUIDA+TUS+INVERSIONES+AMAI+JULIO+2025.pdf?t=1759779160`,
  },
];

export function InformacionCorporativa() {
  return (
    <section id="informacion-corporativa" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 py-24 lg:px-8 lg:py-28">
        <Reveal>
          <p className="label text-indigo">
            Información Corporativa · Corporate Information
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="heading mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3rem)] text-ink text-balance">
            Conozca a FIMSE a detalle
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-[16px] font-light leading-[1.7] text-muted">
            Empresa registrada ante la Comisión Nacional Bancaria y de Valores ·
            RAI 30003-001-(13859)-21/08/2015 · Miembro de la Asociación Mexicana
            de Asesores en Inversiones, A.C. (AMAI).
          </p>
        </Reveal>

        <div className="mt-12">
          <DownloadList items={CORPORATIVO} />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- ANÁLISIS */
const ARTICLES = [
  {
    img: ANALISIS_IMG_1,
    title: "Perspectivas de los mercados globales · Q2 2026",
    date: "12 de mayo, 2026",
  },
  {
    img: ANALISIS_IMG_2,
    title: "Estrategias de preservación patrimonial en entornos volátiles",
    date: "28 de abril, 2026",
  },
];

export function Analisis() {
  return (
    <section id="analisis" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 py-24 lg:px-8 lg:py-28">
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <p className="label text-indigo">Análisis</p>
            <h2 className="heading mt-4 text-[clamp(1.9rem,4vw,3rem)] text-ink">
              Análisis y perspectivas
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <a
              href="/analisis"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-ink/15 px-6 py-3 text-[13px] font-medium text-ink transition-colors hover:border-ink/40 sm:inline-flex"
            >
              Ver más
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {ARTICLES.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.1} className="group">
              <a href="#analisis" className="block">
                <div className="overflow-hidden rounded-2xl">
                  <div
                    className="aspect-[16/10] w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url(${a.img})` }}
                    aria-hidden
                  />
                </div>
                <p className="label mt-6 text-muted">{a.date}</p>
                <h3 className="heading mt-3 text-xl text-ink transition-colors group-hover:text-indigo lg:text-2xl">
                  {a.title}
                </h3>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------- CTA CARD */
export function CTAFinal() {
  return (
    <section id="contacto" className="bg-base">
      <div className="mx-auto max-w-editorial px-6 pb-24 lg:px-8 lg:pb-28">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-navy lg:grid-cols-2">
          <div className="flex flex-col justify-center p-9 lg:p-14">
            <Reveal>
              <p className="label text-white/50">Consultas y Aclaraciones</p>
              <h2 className="heading mt-5 text-[clamp(2rem,4vw,3rem)] text-white text-balance">
                Comience a construir un mejor patrimonio
              </h2>
              <p className="mt-5 max-w-md text-[15px] font-light leading-[1.75] text-white/70">
                Habla con un asesor experto. Reciba asesoría patrimonial
                independiente, diseñada para sus objetivos.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="mailto:contacto@fimse.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-[13px] font-medium text-navy transition-colors duration-300 hover:bg-lav"
                >
                  Enviar mensaje
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href="tel:8003751921"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-[13px] font-medium text-white transition-colors hover:border-white/50"
                >
                  800 375 1921
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-8">
                <div>
                  <p className="label text-white/40">CDMX</p>
                  <p className="mt-1 text-[15px] text-white">55 3073 9952</p>
                </div>
                <div>
                  <p className="label text-white/40">Correo</p>
                  <p className="mt-1 text-[15px] text-white">
                    contacto@fimse.com
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${CTA_IMG})` }}
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
