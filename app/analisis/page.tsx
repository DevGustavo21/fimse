import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ExternalLink,
  FileText,
  Library,
  Newspaper,
  Presentation,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import { Reveal } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Análisis · FIMSE",
  description:
    "Centro de Análisis FIMSE: boletines informativos, información PLD/Financiamiento al Terrorismo, guías educativas, glosario financiero y material de apoyo a asesores.",
};

const FIMSE = "https://www.fimse.com";

const RECURSOS = [
  {
    icon: Newspaper,
    title: "Boletín Informativo",
    desc: "Boletín semanal de análisis de mercados y notas especiales vigentes.",
    href: "/analisis/boletines",
    internal: true,
  },
  {
    icon: ShieldAlert,
    title: "Información PLD / Financiamiento al Terrorismo",
    desc: "Ligas de verificación a listas oficiales, Manual de PLD/FT y buzón interno de denuncia.",
    href: "/analisis/pld",
    internal: true,
  },
  {
    icon: BarChart3,
    title: "Resumen de Emisora",
    desc: "Expectativa de resultados e información de los ETF´s en posición.",
    href: "/analisis/emisoras",
    internal: true,
  },
];

const CATEGORIAS = [
  {
    icon: BookOpen,
    title: "Notas y Artículos de interés",
    href: "/analisis/notas",
  },
  {
    icon: Presentation,
    title: "Presentaciones",
    href: "/analisis/presentaciones",
  },
  {
    icon: Library,
    title: "Guías educativas",
    href: "/analisis/guias-educativas",
  },
  {
    icon: BookOpen,
    title: "Glosario Financiero",
    href: "/analisis/glosario",
  },
  {
    icon: Newspaper,
    title: "Boletines 2025",
    href: "/analisis/boletines-2025",
  },
  {
    icon: FileText,
    title: "Boletines 2024",
    href: "/analisis/boletines-2024",
  },
];

const MATERIAL = [
  {
    icon: Wrench,
    title: "Herramientas de ventas",
    desc: "Material de apoyo para asesores FIMSE.",
    href: `${FIMSE}/an%C3%A1lisis/herramientas-de-ventas/`,
  },
  {
    icon: ExternalLink,
    title: "Acceso a Webmail",
    desc: "Correo institucional para colaboradores.",
    href: "https://webmail.jimdo.com/index.php",
  },
];

export default function AnalisisPage() {
  return (
    <AnalisisShell
      title="Análisis FIMSE"
      subtitle="Investigación, boletines y recursos para la toma de decisiones de inversión, con apego al cumplimiento normativo."
    >
      {/* Recursos destacados */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Documentos y recursos</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-5 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink text-balance">
              Acceda a nuestros documentos publicados
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {RECURSOS.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.title} delay={i * 0.08} className="group h-full">
                  <Link
                    href={r.href}
                    className="flex h-full flex-col rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                      <Icon
                        className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="heading mt-6 text-xl text-ink">{r.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] font-light leading-[1.7] text-muted">
                      {r.desc}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-indigo">
                      Ver sección
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Categorías de análisis</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-5 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink text-balance">
              Explore por tipo de contenido
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIAS.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={(i % 3) * 0.06} className="group">
                  <Link href={c.href}>
                    <div className="flex h-full items-center gap-4 bg-base p-7 transition-colors duration-300 hover:bg-surface">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lav">
                        <Icon
                          className="h-5 w-5 text-indigo"
                          strokeWidth={1.6}
                        />
                      </div>
                      <span className="flex-1 text-[16px] font-medium text-ink">
                        {c.title}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Material de apoyo a asesores */}
      <section className="border-t border-line bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Material de Apoyo a Asesores</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-5 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink text-balance">
              Recursos internos
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {MATERIAL.map((m, i) => {
              const Icon = m.icon;
              return (
                <Reveal key={m.title} delay={i * 0.08} className="group">
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-start gap-5 rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                      <Icon
                        className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                        strokeWidth={1.6}
                      />
                    </div>
                    <div>
                      <h3 className="heading text-xl text-ink">{m.title}</h3>
                      <p className="mt-2 text-[15px] font-light leading-[1.7] text-muted">
                        {m.desc}
                      </p>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </AnalisisShell>
  );
}
