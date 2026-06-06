import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { NOTAS } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Notas y Artículos de interés · Análisis · FIMSE",
  description:
    "Notas de interés y artículos especiales del equipo de análisis de FIMSE, disponibles para descarga en formato PDF.",
};

export default function NotasPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Notas"
      title="Notas de Interés"
      subtitle="Notas y artículos especiales sobre los temas que mueven a los mercados."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">
              {NOTAS.length} documento{NOTAS.length === 1 ? "" : "s"} disponible
              {NOTAS.length === 1 ? "" : "s"}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Notas y artículos
            </h2>
          </Reveal>
          <DownloadList items={NOTAS} />
        </div>
      </section>
    </AnalisisShell>
  );
}
