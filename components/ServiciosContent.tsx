"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  GraduationCap,
  Landmark,
  Mail,
  Phone,
  Scale,
} from "lucide-react";
import { Reveal } from "./SmoothScroll";

const INTRO = [
  "Como Asesores independientes en inversiones, FIMSE tiene el compromiso con los clientes de mantener y hacer crecer su patrimonio. Determinamos el Perfil de nuestros clientes y sus objetivos de inversión para precisar la mejor estrategia y la adecuada distribución de activos financieros.",
  "Como asesor independiente, FIMSE realiza la compra o venta de activos financieros de acuerdo al perfil de inversión y objetivos de cada uno de nuestros clientes, a través de los principales grupos financieros nacionales y del extranjero con los que tiene acuerdos.",
];

const CLOSING = [
  "En FIMSE tenemos un profundo conocimiento de las leyes financieras que nos permiten brindarles a nuestros clientes y socios una asesoría financiera integral en distintos sectores financieros. Somos una institución registrada ante la Comisión Nacional Bancaria y de Valores y nuestros asesores cuentan con la certificación ante la Asociación Mexicana de Intermediarios Bursátiles (AMIB).",
  "Cuando un cliente confía a FIMSE la administración de su patrimonio y/o de su tesorería está contratando a un grupo de profesionales financieros que lo asesorarán tanto en la definición de sus estrategias de inversión como en el seguimiento y logro de objetivos, apegados siempre al cumplimiento normativo.",
];

const SERVICES = [
  {
    icon: Briefcase,
    title:
      "Gestión y Asesoría de Inversión para Tesorerías, Fondos de Ahorro y de Pensiones",
    desc: "Resaltamos la toma de decisiones al invertir buscando obtener el mayor rendimiento sobre el capital a largo plazo, para lo cual es importante encontrar la composición óptima de los activos. Proporcionamos servicios de administración de cartera de valores, tomando decisiones de inversión a nombre y por cuenta de terceros, así como asesoría de inversiones en valores, análisis y emisión de recomendaciones de manera individualizada.",
  },
  {
    icon: BarChart3,
    title: "Asesoramiento Técnico",
    desc: "Con el objeto de optimizar el manejo de los recursos, establecemos con nuestros clientes el control y la verificación oportuna del flujo de caja de la empresa, suministrando información oportuna y confiable al área financiera para la toma de decisiones.",
  },
  {
    icon: Landmark,
    title: "Asesoría para Acceso a Diferentes Productos Financieros",
    desc: "El proceso de otorgamiento de un crédito es amplio y complejo. En FIMSE trabajamos en el análisis de los aspectos y factores para comparar los costos y beneficios que otorga el producto o servicio crediticio requerido por nuestros clientes.",
  },
  {
    icon: Scale,
    title: "Consultoría Normativa",
    desc: "La asesoría normativa y el cumplimiento regulatorio en aspectos contables, crédito, administración de riesgos, auditoría, gobierno corporativo y prevención de lavado de dinero, a instituciones que participan en el sistema financiero mexicano y empresas del sector industrial y comercial, son algunos ejemplos.",
  },
  {
    icon: GraduationCap,
    title: "Capacitación Especializada en el Sector Financiero",
    desc: "Los servicios que presta el sistema financiero son numerosos y cada vez más necesarios para el comportamiento económico de particulares y empresas. En FIMSE estamos convencidos de que la capacitación especializada en el sector financiero y en sus distintos mercados toma cada vez mayor relevancia en la toma de decisiones.",
  },
];

function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`
    );
    const subject = encodeURIComponent("Consulta de servicios · FIMSE");
    window.location.href = `mailto:contacto@fimse.com?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="nombre" className="label text-muted">
          Nombre *
        </label>
        <input
          id="nombre"
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line bg-base px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo"
          placeholder="Su nombre completo"
        />
      </div>
      <div>
        <label htmlFor="email" className="label text-muted">
          Email *
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-xl border border-line bg-base px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo"
          placeholder="correo@ejemplo.com"
        />
      </div>
      <div>
        <label htmlFor="mensaje" className="label text-muted">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          rows={4}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-line bg-base px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo"
          placeholder="¿En qué podemos ayudarle?"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-indigo"
      >
        Enviar mensaje
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.8}
        />
      </button>

      <p className="text-[12px] leading-relaxed text-muted">
        Se aplica nuestra{" "}
        <a href="#" className="text-indigo underline-offset-2 hover:underline">
          Política de Privacidad
        </a>
        . Los campos marcados con * son obligatorios.
      </p>
    </form>
  );
}

export default function ServiciosContent() {
  return (
    <main className="bg-base">
      {/* Header */}
      <section className="bg-lav pt-[108px]">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Servicios</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="heading mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] text-ink text-balance">
              Servicios FIMSE
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[18px] font-light leading-[1.7] text-muted">
              ¿Cómo proporciona FIMSE sus servicios asesorados de inversión?
            </p>
          </Reveal>
        </div>
      </section>

      {/* Intro + fee callout */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              {INTRO.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="mb-6 text-[16px] font-light leading-[1.8] text-muted">
                    {p}
                  </p>
                </Reveal>
              ))}
              {CLOSING.map((p, i) => (
                <Reveal key={`c-${i}`} delay={i * 0.05}>
                  <p className="mb-6 text-[16px] font-light leading-[1.8] text-muted">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <div className="rounded-2xl bg-navy p-8 lg:p-10">
                  <p className="label text-white/50">Modelo de honorarios</p>
                  <p className="mt-5 text-[16px] font-light leading-[1.75] text-white/85">
                    FIMSE cobra a sus clientes un honorario fijo o «fee» sobre el
                    saldo promedio del valor de la cartera al cierre de cada mes,
                    el cual se paga mensualmente. El cliente conoce de antemano y
                    puntualmente sus costos.
                  </p>
                  <div className="my-6 h-px w-full bg-white/10" />
                  <p className="text-[16px] font-light leading-[1.75] text-white/85">
                    Un asesor independiente tiene prohibido por Ley recibir
                    remuneraciones distintas a los honorarios pactados con el
                    cliente. Por ello, nuestro principal interés radica en
                    mantener y hacer crecer su patrimonio:{" "}
                    <span className="font-medium text-white">
                      no generamos comisiones por «solo mover el dinero».
                    </span>
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios list */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-28">
          <Reveal>
            <p className="label text-indigo">Nuestros servicios</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3rem)] text-ink text-balance">
              Asesoría financiera integral
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal
                  key={s.title}
                  delay={(i % 2) * 0.08}
                  className={`group ${
                    i === SERVICES.length - 1 && SERVICES.length % 2 !== 0
                      ? "md:col-span-2"
                      : ""
                  }`}
                >
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover lg:p-10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                      <Icon
                        className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3 className="heading mt-6 text-xl text-ink">{s.title}</h3>
                    <p className="mt-3 text-[15px] font-light leading-[1.75] text-muted">
                      {s.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Más información + form */}
      <section id="contacto" className="border-t border-line bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="label text-indigo">Más información</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="heading mt-5 text-[clamp(1.9rem,4vw,2.75rem)] text-ink text-balance">
                  ¿Desea conocer más sobre nuestros servicios?
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-[16px] font-light leading-[1.75] text-muted">
                  Deje sus datos y uno de nuestros asesores le contactará con
                  gusto.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href="mailto:contacto@fimse.com"
                    className="group flex items-center gap-3 text-ink transition-colors hover:text-indigo"
                  >
                    <Mail className="h-4 w-4 text-indigo" strokeWidth={1.6} />
                    <span className="text-[16px]">contacto@fimse.com</span>
                  </a>
                  <a
                    href="tel:8003751921"
                    className="group flex items-center gap-3 text-ink transition-colors hover:text-indigo"
                  >
                    <Phone className="h-4 w-4 text-indigo" strokeWidth={1.6} />
                    <span className="text-[16px]">
                      800 375 1921 · desde todo el interior de la República
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-line bg-surface p-7 lg:p-10">
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
