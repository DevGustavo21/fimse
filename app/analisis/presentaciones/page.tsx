import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { PRESENTACIONES } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Presentaciones y Discursos · Análisis · FIMSE",
  description:
    "Presentaciones especiales y discursos sobre panorama macroeconómico y perspectivas de mercado, disponibles para descarga en formato PDF.",
};

export default function PresentacionesPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Presentaciones"
      title="Presentaciones Especiales y Discursos"
      subtitle="Material de conferencias, panoramas macroeconómicos y perspectivas de organismos financieros."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">
              {PRESENTACIONES.length} documentos disponibles
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Presentaciones
            </h2>
          </Reveal>
          <DownloadList items={PRESENTACIONES} />
        </div>
      </section>
    </AnalisisShell>
  );
}
