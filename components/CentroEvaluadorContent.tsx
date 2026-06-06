import Image from "next/image";
import {
  Award,
  Clock,
  ExternalLink,
  GraduationCap,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Reveal } from "./SmoothScroll";

const QUIENES_IMG =
  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80";

const CONOCER_URL =
  "https://conocer.gob.mx/liga_interes/el-consejo-nacional-de-normalizacion-y-certificacion-de-competencias-laborales/";
const RENAP_URL =
  "https://conocer.gob.mx/registro-nacional-personas-competencias-certificadas/";
const WHATSAPP_URL =
  "https://api.whatsapp.com/send?phone=525564806404&text=Hola%2C+me+interesa+recibir+m%C3%A1s+informaci%C3%B3n.";

const ESTANDARES = [
  {
    code: "EC0076",
    desc: "Evaluación de la competencia de candidatos con base en estándares de competencia.",
  },
  {
    code: "EC0217.01",
    desc: "Impartición de cursos de formación de capital humano de manera presencial grupal.",
  },
  {
    code: "EC1253",
    desc: "Asesoría y promoción de productos, servicios y soluciones financieras en instituciones de crédito y ahorro.",
  },
];

const EVALUADORES = [
  {
    code: "EC0076",
    people: [
      { name: "Margarita Ortiz Escobar", folio: "40278723" },
      { name: "Carlos Flores Juárez", folio: "40278523" },
      { name: "Francisco Xavier Barrios Ortiz", folio: "40278423" },
    ],
  },
  {
    code: "EC1253",
    people: [
      { name: "Margarita Ortiz Escobar", folio: "40306323" },
      { name: "Carlos Flores Juárez", folio: "40306223" },
      { name: "Francisco Xavier Barrios Ortiz", folio: "40306123" },
    ],
  },
];

export default function CentroEvaluadorContent() {
  return (
    <main className="bg-base">
      {/* Header */}
      <section className="bg-lav pt-[108px]">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Certificación CONOCER · SEP</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="heading mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] text-ink text-balance">
              Centro Evaluador FIMSE
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[18px] font-light leading-[1.7] text-muted">
              Centro Evaluador con fines de certificación en estándares de
              competencia laboral, con validez oficial de la SEP.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ¿Quiénes somos? */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <p className="label text-indigo">¿Quiénes somos?</p>
                <p className="mt-5 text-[clamp(1.3rem,2.4vw,1.7rem)] font-light leading-[1.5] text-ink">
                  Somos un Centro Evaluador con fines de certificación en los
                  estándares de competencia del organismo{" "}
                  <a
                    href={CONOCER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-indigo underline-offset-4 hover:underline"
                  >
                    CONOCER
                  </a>
                  , con validez de la SEP.
                </p>

                <div className="mt-8 rounded-2xl border border-indigo/20 bg-lav/60 p-6">
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-indigo" strokeWidth={1.6} />
                    <p className="label text-indigo">Cédula de acreditación</p>
                  </div>
                  <p className="mt-3 text-[15px] font-light leading-[1.7] text-ink">
                    Obtuvimos nuestra Cédula de Acreditación No.{" "}
                    <span className="font-semibold">CE00021-OC 122-22</span> en
                    julio de 2023.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                <Image
                  src={QUIENES_IMG}
                  alt="Centro Evaluador FIMSE"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Estándares */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Certificaciones</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-4 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink text-balance">
              ¿En qué estándares me puedo certificar?
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ESTANDARES.map((e, i) => (
              <Reveal key={e.code} delay={i * 0.08} className="group h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                    <GraduationCap
                      className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="heading mt-6 text-2xl text-indigo">{e.code}</p>
                  <p className="mt-3 flex-1 text-[15px] font-light leading-[1.7] text-muted">
                    {e.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ¿Quiénes me pueden evaluar? */}
      <section className="border-t border-line bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Nuestros evaluadores</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-4 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)] text-ink text-balance">
              ¿Quiénes me pueden evaluar?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-3xl text-[15px] font-light leading-[1.7] text-muted">
              Nuestros evaluadores cuentan con su certificado de competencia
              emitido por el CONOCER y respaldados por FIMSE. Puede consultar su
              validez en el{" "}
              <a
                href={RENAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo underline-offset-4 hover:underline"
              >
                Registro Nacional de Personas con Competencias Certificadas
                (RENAP)
              </a>
              .
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {EVALUADORES.map((group, i) => (
              <Reveal key={group.code} delay={i * 0.08}>
                <div className="overflow-hidden rounded-2xl border border-line bg-base">
                  <div className="flex items-center gap-3 border-b border-line bg-surface/60 px-6 py-4">
                    <span className="rounded-full bg-indigo px-3 py-1 text-[12px] font-semibold text-white">
                      {group.code}
                    </span>
                    <span className="label text-muted">Evaluador y folio</span>
                  </div>
                  <ul className="divide-y divide-line">
                    {group.people.map((p) => (
                      <li
                        key={p.folio}
                        className="flex items-center justify-between gap-4 px-6 py-4"
                      >
                        <span className="text-[15px] text-ink">{p.name}</span>
                        <span className="shrink-0 font-mono text-[13px] text-muted">
                          {p.folio}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contáctanos */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="overflow-hidden rounded-[28px] bg-navy px-7 py-14 lg:px-16 lg:py-16">
            <Reveal>
              <p className="label text-white/50">Contáctanos</p>
              <h2 className="heading mt-4 text-[clamp(1.8rem,3.6vw,2.6rem)] text-white text-balance">
                ¿Le interesa certificarse?
              </h2>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Reveal delay={0.05}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-7 transition-colors hover:border-white/40"
                >
                  <MessageCircle className="h-6 w-6 text-white" strokeWidth={1.5} />
                  <p className="label mt-5 text-white/50">WhatsApp</p>
                  <p className="mt-2 text-[18px] font-medium text-white">
                    55 6480 6404
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70">
                    Escribir por WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href="tel:8003751921"
                  className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-7 transition-colors hover:border-white/40"
                >
                  <Phone className="h-6 w-6 text-white" strokeWidth={1.5} />
                  <p className="label mt-5 text-white/50">
                    Toda la República Mexicana
                  </p>
                  <p className="mt-2 text-[18px] font-medium text-white">
                    800 375 1921
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white/70">
                    Llamar ahora
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-7">
                  <Clock className="h-6 w-6 text-white" strokeWidth={1.5} />
                  <p className="label mt-5 text-white/50">Horario de atención</p>
                  <p className="mt-2 text-[18px] font-medium text-white">
                    8:00 a.m. – 4:00 p.m.
                  </p>
                  <span className="mt-4 text-[13px] font-light text-white/60">
                    Lunes a viernes
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
