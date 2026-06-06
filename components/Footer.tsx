"use client";

import { ArrowRight } from "lucide-react";
import Logo from "./Logo";

const COLUMNS = [
  {
    title: "Empresa",
    links: [
      { label: "¿Quiénes somos?", href: "/#nosotros" },
      { label: "Servicios", href: "/servicios" },
      { label: "Análisis", href: "/analisis" },
      { label: "Normatividad", href: "/normatividad" },
      { label: "Centro Evaluador", href: "/centro-evaluador" },
      { label: "Consultas y Aclaraciones", href: "/contacto" },
    ],
  },
  {
    title: "Información",
    links: [
      { label: "Aviso de Privacidad", href: "#" },
      { label: "Aviso Legal", href: "#" },
      { label: "Preguntas Frecuentes", href: "#" },
      { label: "Sitios de Interés", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy">
      <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand + contact */}
          <div className="lg:col-span-5">
            <Logo height={60} variant="light" />
            <p className="mt-5 max-w-xs text-[14px] font-light leading-[1.7] text-white/60">
              Asesoría Patrimonial Independiente, S de RL de CV. Registrados ante
              la CNBV · Miembro de AMAI.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
              <div>
                <p className="label text-white/40">Correo</p>
                <a
                  href="mailto:contacto@fimse.com"
                  className="mt-1 block text-[15px] text-white transition-colors hover:text-white/70"
                >
                  contacto@fimse.com
                </a>
              </div>
              <div>
                <p className="label text-white/40">Teléfono</p>
                <a
                  href="tel:8003751921"
                  className="mt-1 block text-[15px] text-white transition-colors hover:text-white/70"
                >
                  800 375 1921 · 55 3073 9952
                </a>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <p className="label text-white/40">{col.title}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] font-light text-white/70 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <p className="label text-white/40">Manténgase informado</p>
            <form
              className="mt-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1.5 pl-5 pr-1.5">
                <input
                  type="email"
                  required
                  placeholder="Su correo electrónico"
                  className="w-full bg-transparent text-[14px] text-white placeholder:text-white/40 focus:outline-none"
                  aria-label="Correo electrónico"
                />
                <button
                  type="submit"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-colors hover:bg-lav"
                  aria-label="Suscribirse"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 h-px w-full bg-white/10" />

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] tracking-wide text-white/50">
            © 2012. Todos los derechos reservados. FIMSE S de RL de CV
          </p>
          <p className="label text-white/40">
            RAI 30003-001-(13859)-21/08/2015
          </p>
        </div>
      </div>
    </footer>
  );
}
