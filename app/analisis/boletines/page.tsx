import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { BOLETINES_INFORMATIVO, NOTAS_ESPECIALES } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Boletín Informativo · Análisis · FIMSE",
  description:
    "Boletín Informativo FIMSE: boletines semanales vigentes y notas especiales sobre tipo de cambio y premisas de inversión, disponibles para descarga en PDF.",
};

export default function BoletinesPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Boletín"
      title="Boletín FIMSE"
      subtitle="Boletín Informativo con el análisis semanal de los mercados y notas especiales."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Boletines recientes</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Boletín Informativo
            </h2>
          </Reveal>
          <DownloadList items={BOLETINES_INFORMATIVO} />

          <Reveal>
            <p className="label mt-20 text-indigo">Notas Especiales</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Documentos especiales
            </h2>
          </Reveal>
          <DownloadList items={NOTAS_ESPECIALES} />
        </div>
      </section>
    </AnalisisShell>
  );
}
