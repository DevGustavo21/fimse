import type { Metadata } from "next";
import { Download, Sparkles } from "lucide-react";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { BOLETINES_2025, PREMISAS_2025 } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Boletines 2025 · Análisis · FIMSE",
  description:
    "Boletines informativos FIMSE 2025 y premisas de inversión del año en curso, disponibles para descarga en formato PDF.",
};

export default function Boletines2025Page() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Boletines"
      title="FIMSE Boletines 2025"
      subtitle="Boletines informativos publicados durante 2025. Descargue cada documento en formato PDF."
    >
      {/* Premisas destacadas */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 pt-20 lg:px-8 lg:pt-24">
          <Reveal>
            <a
              href={PREMISAS_2025.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start gap-5 rounded-2xl bg-navy p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10"
            >
              <div className="flex items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Sparkles className="h-5 w-5 text-white" strokeWidth={1.6} />
                </div>
                <div>
                  <p className="label text-white/50">Documento del año</p>
                  <h2 className="heading mt-1 text-xl text-white">
                    FIMSE Premisas de Inversión 2025
                  </h2>
                  <p className="mt-1 text-[12px] text-white/50">
                    PDF · {PREMISAS_2025.size}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-navy transition-colors group-hover:bg-lav">
                Descargar
                <Download className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Lista de boletines */}
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-16 lg:px-8 lg:py-20">
          <Reveal>
            <p className="label text-indigo">
              {BOLETINES_2025.length} boletines publicados
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Boletines informativos
            </h2>
          </Reveal>
          <DownloadList items={BOLETINES_2025} />
        </div>
      </section>
    </AnalisisShell>
  );
}
