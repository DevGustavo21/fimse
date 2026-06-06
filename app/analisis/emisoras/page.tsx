import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { EMISORAS_ETF, EMISORAS_RESULTADOS } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Resumen de Emisora · Análisis · FIMSE",
  description:
    "Resumen de emisoras: expectativa de resultados e información de ETF´s en posición (SDIV, SQQQ, SHYG, IVV, VOO, IBIT), disponibles para descarga en PDF.",
};

export default function EmisorasPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Emisoras"
      title="Resumen de Emisora"
      subtitle="Expectativa de resultados e información de los ETF´s en posición."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Resultados</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Expectativa de resultados
            </h2>
          </Reveal>
          <DownloadList items={EMISORAS_RESULTADOS} />

          <Reveal>
            <p className="label mt-20 text-indigo">
              Información de ETF´s en Posición
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Fichas técnicas
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mb-10 mt-2 text-[13px] font-light text-muted">
              Fuente: Emisores de ETF´s (último disponible).
            </p>
          </Reveal>
          <DownloadList items={EMISORAS_ETF} />
        </div>
      </section>
    </AnalisisShell>
  );
}
