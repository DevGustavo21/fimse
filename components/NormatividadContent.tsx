import { Globe, Mail, Phone } from "lucide-react";
import { Reveal } from "./SmoothScroll";
import DownloadList from "./analisis/DownloadList";
import type { Boletin } from "@/lib/analisis";

const BASE = "https://www.fimse.com";

const GUIA: Boletin[] = [
  {
    title: "Guía de Inversión",
    name: "GUIA DE INVERSION.pdf",
    size: "1.6 MB",
    href: `${BASE}/app/download/8187544062/GUIA+DE+INVERSION.pdf?t=1702667040`,
  },
];

const CUESTIONARIOS: Boletin[] = [
  {
    title: "Cuestionario · Perfil del Cliente",
    name: "Cuestionario Perfil del Cliente.pdf",
    size: "51.2 KB",
    href: `${BASE}/app/download/8245482862/Cuestionario+Perfil+del+Cliente.pdf?t=1747186761`,
  },
  {
    title: "Formato KYC",
    name: "Formato KYC.pdf",
    size: "48.0 KB",
    href: `${BASE}/app/download/8245482962/Formato+KYC.pdf?t=1747186794`,
  },
];

const DISPOSICIONES: Boletin[] = [
  {
    title: "Disposiciones de carácter general · 2015",
    name: "Disposiciones de carácter general 2015.pdf",
    size: "397.8 KB",
    desc: "Publicadas en el Diario Oficial de la Federación el 9 de enero de 2015. Modificadas mediante resolución publicada el 29 de julio, 26 de octubre de 2015 y 9 de febrero de 2016.",
    href: `${BASE}/app/download/8086520862/Disposiciones+de+car%C3%A1cter+general+aplicables+a+las+entidades+financieras+y+dem%C3%A1s+personas+que+proporcionen+servicios+de.pdf?t=1702667027`,
  },
  {
    title: "Disposiciones de carácter general · 2023 (enero)",
    name: "DOF - Diario Oficial de la Federación.pdf",
    size: "521.3 KB",
    desc: "Publicadas en el Diario Oficial de la Federación el 20 de enero de 2023.",
    href: `${BASE}/app/download/8187018462/DOF+-+Diario+Oficial+de+la+Federaci%C3%B3n+%281%29.pdf?t=1702667027`,
  },
  {
    title: "Disposiciones de carácter general · 2023 (septiembre)",
    name: "DISPOSICIONES de carácter general 13092023.pdf",
    size: "500.5 KB",
    desc: "Publicadas en el Diario Oficial de la Federación el 13 de septiembre de 2023.",
    href: `${BASE}/app/download/8187018662/DISPOSICIONES+de+car%C3%A1cter+general+aplicables+a+las+entidades+financieras+y+dem%C3%A1s+personas+que+proporcionen+servicios+de+inversi%C3%B3n+13092023.pdf?t=1702667027`,
  },
];

const LEY: Boletin[] = [
  {
    title: "Ley del Mercado de Valores",
    name: "LEY DEL MERCADO DE VALORES.pdf",
    size: "677.0 KB",
    href: `${BASE}/app/download/7344996162/LEY+DEL+MERCADO+DE+VALORES.pdf?t=1522261204`,
  },
];

const CONDUSEF_DOC: Boletin[] = [
  {
    title: "CONDUSEF · Guía para Evitar Fraudes Financieros",
    name: "FRAUDES_FINANCIEROS_web.pdf",
    size: "6.3 MB",
    href: `${BASE}/app/download/7969951062/FRAUDES_FINANCIEROS_web.pdf?t=1718373378`,
  },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <>
      <Reveal>
        <p className="label text-indigo">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="heading mt-4 max-w-3xl text-[clamp(1.6rem,3.4vw,2.4rem)] text-ink text-balance">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-[15px] font-light italic leading-[1.7] text-muted">
            {intro}
          </p>
        </Reveal>
      )}
    </>
  );
}

export default function NormatividadContent() {
  return (
    <main className="bg-base">
      {/* Header */}
      <section className="bg-lav pt-[108px]">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Normatividad</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="heading mt-5 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)] text-ink text-balance">
              Normatividad FIMSE
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[18px] font-light leading-[1.7] text-muted">
              Marco regulatorio, documentación de cumplimiento y recursos
              oficiales que rigen nuestra operación como asesores de inversión
              independientes registrados ante la CNBV.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Documentos FIMSE */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Documentos"
            title="Documentos y cuestionarios FIMSE"
          />
          <div className="mt-10">
            <DownloadList items={GUIA} />
          </div>
          <Reveal>
            <p className="label mt-14 text-indigo">Cuestionarios FIMSE</p>
          </Reveal>
          <div className="mt-6">
            <DownloadList items={CUESTIONARIOS} />
          </div>
        </div>
      </section>

      {/* Disposiciones */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Marco regulatorio"
            title="Disposiciones de carácter general aplicables a las entidades financieras y demás personas que proporcionen servicios de inversión"
          />
          <div className="mt-10">
            <DownloadList items={DISPOSICIONES} />
          </div>
        </div>
      </section>

      {/* Ley del Mercado de Valores */}
      <section className="border-t border-line bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <SectionHeading eyebrow="Legislación" title="Ley del Mercado de Valores" />
          <div className="mt-10">
            <DownloadList items={LEY} />
          </div>
        </div>
      </section>

      {/* CONDUSEF */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Protección al usuario"
            title="CONDUSEF"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <DownloadList items={CONDUSEF_DOC} />

            <Reveal delay={0.05}>
              <div className="flex h-full flex-col rounded-2xl bg-navy p-8 lg:p-10">
                <p className="text-[15px] font-medium leading-snug text-white">
                  Comisión Nacional para la Protección y Defensa de los Usuarios
                  de Servicios Financieros
                </p>
                <div className="mt-6 flex flex-col gap-4">
                  <a
                    href="http://www.condusef.gob.mx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/85 transition-colors hover:text-white"
                  >
                    <Globe className="h-4 w-4 shrink-0 text-white/50" strokeWidth={1.6} />
                    <span className="text-[15px]">www.condusef.gob.mx</span>
                  </a>
                  <div className="flex items-center gap-3 text-white/85">
                    <Phone className="h-4 w-4 shrink-0 text-white/50" strokeWidth={1.6} />
                    <span className="text-[15px]">
                      01 800 999 80 80 · territorio nacional
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-white/85">
                    <Phone className="h-4 w-4 shrink-0 text-white/50" strokeWidth={1.6} />
                    <span className="text-[15px]">(55) 53 40 09 99 · Ciudad de México</span>
                  </div>
                  <a
                    href="mailto:asesoria@condusef.gob.mx"
                    className="flex items-center gap-3 text-white/85 transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-white/50" strokeWidth={1.6} />
                    <span className="text-[15px]">asesoria@condusef.gob.mx</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-16 max-w-3xl text-center text-[13px] font-light leading-relaxed text-muted">
              <span className="font-semibold text-ink">NOTA:</span> al acceder a
              los sitios o ligas de interés, usted abandona el sitio web
              www.fimse.com. La información presentada en el sitio al que se
              dirige no es responsabilidad de FIMSE Asesoría Patrimonial
              Independiente, S de RL de CV.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
