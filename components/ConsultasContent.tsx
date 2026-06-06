"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, ShieldCheck } from "lucide-react";
import { Reveal } from "./SmoothScroll";

const HERO_IMG =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80";

function ConsultasForm() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\n\n${mensaje}`
    );
    const subject = encodeURIComponent("Consultas y Aclaraciones · FIMSE");
    window.location.href = `mailto:consultasyaclaraciones@fimse.com?subject=${subject}&body=${body}`;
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
          Mensaje *
        </label>
        <textarea
          id="mensaje"
          rows={5}
          required
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="mt-2 w-full resize-none rounded-xl border border-line bg-base px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-indigo"
          placeholder="Describa su duda o aclaración"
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

export default function ConsultasContent() {
  return (
    <main className="bg-base">
      {/* Header */}
      <section className="bg-lav pt-[108px]">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Atención al cliente</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="heading mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] text-ink text-balance">
              Consultas y Aclaraciones
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[18px] font-light leading-[1.7] text-muted">
              ¿Tiene dudas o aclaraciones? Estamos para ayudarle.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Llamada + imagen */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div>
                <p className="label text-indigo">Hable con un asesor</p>
                <p className="mt-5 text-[clamp(1.4rem,2.6vw,1.9rem)] font-light leading-[1.4] text-ink">
                  ¿Le gustaría conocer más acerca de nuestros servicios y recibir
                  asesoría con un especialista? Marque{" "}
                  <a
                    href="tel:8003751921"
                    className="font-medium text-indigo underline-offset-4 hover:underline"
                  >
                    800 375 1921
                  </a>
                  .
                </p>
                <a
                  href="tel:8003751921"
                  className="mt-8 inline-flex items-center gap-3 rounded-full border border-ink/15 px-7 py-4 text-[14px] font-medium text-ink transition-colors hover:border-ink/40"
                >
                  <Phone className="h-4 w-4 text-indigo" strokeWidth={1.7} />
                  Llamar ahora · 800 375 1921
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
                <Image
                  src={HERO_IMG}
                  alt="Asesoría especializada FIMSE"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="label text-indigo">Escríbanos</p>
                <h2 className="heading mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
                  O si lo prefiere, déjenos un mensaje
                </h2>
                <p className="mt-5 max-w-md text-[15px] font-light leading-[1.75] text-muted">
                  Escriba sus datos y haga clic en el botón enviar. Le
                  responderemos a la brevedad.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 flex items-start gap-4 rounded-2xl border border-indigo/20 bg-lav/60 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo">
                    <ShieldCheck className="h-5 w-5 text-white" strokeWidth={1.6} />
                  </div>
                  <p className="text-[14px] font-light leading-[1.7] text-ink">
                    <span className="font-medium">Nota:</span> todos los mensajes
                    serán referidos al Encargado del Cumplimiento Regulatorio.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.15}>
                <a
                  href="mailto:consultasyaclaraciones@fimse.com"
                  className="mt-6 inline-flex items-center gap-3 text-ink transition-colors hover:text-indigo"
                >
                  <Mail className="h-4 w-4 text-indigo" strokeWidth={1.7} />
                  <span className="text-[15px]">
                    consultasyaclaraciones@fimse.com
                  </span>
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-line bg-base p-8 lg:p-10">
                  <ConsultasForm />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
