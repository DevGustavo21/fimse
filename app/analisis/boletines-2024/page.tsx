import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { BOLETINES_2024 } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Boletines 2024 · Análisis · FIMSE",
  description:
    "Archivo histórico de boletines informativos FIMSE publicados durante 2024, disponibles para descarga en formato PDF.",
};

export default function Boletines2024Page() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Boletines"
      title="FIMSE Boletines 2024"
      subtitle="Archivo histórico de boletines informativos publicados durante 2024. Descargue cada documento en formato PDF."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">
              {BOLETINES_2024.length} boletines publicados
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Boletines informativos
            </h2>
          </Reveal>
          <DownloadList items={BOLETINES_2024} />
        </div>
      </section>
    </AnalisisShell>
  );
}
