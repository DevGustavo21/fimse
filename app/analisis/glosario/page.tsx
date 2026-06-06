import type { Metadata } from "next";
import AnalisisShell from "@/components/analisis/AnalisisShell";
import DownloadList from "@/components/analisis/DownloadList";
import { Reveal } from "@/components/SmoothScroll";
import { GLOSARIO } from "@/lib/analisis";

export const metadata: Metadata = {
  title: "Glosario Financiero · Análisis · FIMSE",
  description:
    "Glosario Financiero FIMSE con los principales términos del mundo de las inversiones, disponible para descarga en formato PDF.",
};

export default function GlosarioPage() {
  return (
    <AnalisisShell
      eyebrow="Análisis · Referencia"
      title="Glosario Financiero"
      subtitle="Los principales términos del mundo de las inversiones, explicados con claridad."
    >
      <section className="bg-base">
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-8 lg:py-24">
          <Reveal>
            <p className="label text-indigo">Documento de referencia</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading mb-10 mt-4 text-[clamp(1.6rem,3.2vw,2.2rem)] text-ink">
              Glosario
            </h2>
          </Reveal>
          <DownloadList items={[GLOSARIO]} />
        </div>
      </section>
    </AnalisisShell>
  );
}
