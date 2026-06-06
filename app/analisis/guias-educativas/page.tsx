import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { GUIAS_EDUCATIVAS } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Guías educativas · Análisis · FIMSE",
  description:
    "Guías educativas FIMSE sobre instrumentos de inversión: bonos, acciones y ETF´s, disponibles para descarga en formato PDF.",
};

export default function GuiasEducativasPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Educación"
      title="Guías educativas"
      subtitle="Material educativo para comprender los principales instrumentos de inversión."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">
              {GUIAS_EDUCATIVAS.length} guías disponibles
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Instrumentos de inversión
            </h2>
          </Reveal>
          <DownloadList items={GUIAS_EDUCATIVAS} />
        </div>
      </section>
    </AnalisisShell>
  );
}
