import type { Metadata } from "next";
import { Download, ExternalLink, FileText, Mail, ShieldAlert } from "lucide-react";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import { Reveal } from "@/components/SmoothScroll";
import { PLD_LISTAS, PLD_MANUAL } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Información PLD/FT · Análisis · FIMSE",
  description:
    "Información sobre Prevención de Lavado de Dinero y Financiamiento al Terrorismo: ligas de verificación a listas oficiales, Manual de PLD/FT y buzón interno de denuncia.",
};

export default function PldPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Normatividad"
      title="Información PLD / Financiamiento al Terrorismo"
      subtitle="Herramientas de verificación, documentación y canales de denuncia en materia de Prevención de Lavado de Dinero y Financiamiento al Terrorismo."
    >
      {/* Listas oficiales */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Ligas de verificación</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-5 max-w-2xl text-[clamp(1.8rem,3.6vw,2.5rem)] text-ink text-balance">
              Listas oficiales
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLD_LISTAS.map((l, i) => (
              <Reveal key={l.href} delay={i * 0.08} className="group h-full">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-2xl border border-line bg-base p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lav transition-colors duration-500 group-hover:bg-indigo">
                    <ShieldAlert
                      className="h-5 w-5 text-indigo transition-colors duration-500 group-hover:text-white"
                      strokeWidth={1.6}
                    />
                  </div>
                  <h3 className="heading mt-6 text-lg text-ink">{l.label}</h3>
                  <p className="mt-3 flex-1 text-[14px] font-light leading-[1.7] text-muted">
                    {l.desc}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-indigo">
                    Abrir liga
                    <ExternalLink className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Manual + Operaciones internas */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Manual */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="label text-indigo">FIMSE Manual de PLD/FT</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="heading mt-5 text-[clamp(1.7rem,3.4vw,2.3rem)] text-ink text-balance">
                  Manual de Prevención
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <a
                  href={PLD_MANUAL.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 flex items-center gap-4 rounded-2xl border border-line bg-base p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo/30 hover:shadow-card"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lav transition-colors duration-300 group-hover:bg-indigo">
                    <FileText
                      className="h-5 w-5 text-indigo transition-colors duration-300 group-hover:text-white"
                      strokeWidth={1.6}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-medium text-ink">
                      Manual de PLD/FT
                    </p>
                    <p className="mt-0.5 text-[12px] text-muted">
                      PDF · {PLD_MANUAL.size}
                    </p>
                  </div>
                  <Download
                    className="h-5 w-5 shrink-0 text-muted transition-colors duration-300 group-hover:text-indigo"
                    strokeWidth={1.6}
                  />
                </a>
              </Reveal>
            </div>

            {/* Operaciones internas preocupantes */}
            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="rounded-2xl border border-line bg-base p-8 lg:p-10">
                  <h3 className="heading text-xl text-ink">
                    Operaciones Internas Preocupantes
                  </h3>
                  <p className="mt-4 text-[14px] font-semibold text-ink">
                    Definición
                  </p>
                  <p className="mt-2 text-[15px] font-light italic leading-[1.75] text-muted">
                    A la operación, actividad, conducta o comportamiento de
                    cualquiera de los directivos, funcionarios, empleados y
                    apoderados de la Entidad de que se trate que, por sus
                    características, pudiera contravenir, vulnerar o evadir la
                    aplicación de lo dispuesto por la Ley o las presentes
                    Disposiciones, o aquella que, por cualquier otra causa,
                    resulte dubitativa para las Entidades por considerar que
                    pudiese favorecer o no alertar sobre la actualización de los
                    supuestos previstos en los artículos 139, 148 Bis o 400 Bis
                    del Código Penal Federal.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Buzón interno */}
      <section className="border-t border-line bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <div className="overflow-hidden rounded-[28px] bg-navy px-7 py-14 lg:px-16 lg:py-16">
              <p className="label text-white/50">Buzón Interno</p>
              <h2 className="heading mt-5 max-w-2xl text-[clamp(1.7rem,3.4vw,2.4rem)] text-white text-balance">
                Denuncia anónima para colaboradores
              </h2>
              <p className="mt-5 max-w-2xl text-[15px] font-light leading-[1.75] text-white/70">
                Estimado colaborador de FIMSE: en caso de haber detectado
                cualquier Operación Interna Preocupante, puede enviar un correo
                electrónico para su denuncia anónima a la siguiente dirección.
              </p>
              <a
                href="mailto:buzoninterno@fimse.com"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-medium text-navy transition-colors hover:bg-lav"
              >
                <Mail className="h-4 w-4" strokeWidth={1.8} />
                buzoninterno@fimse.com
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </AnalisisShell>
  );
}
