import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Acceso a su Cuenta · FIMSE",
  description:
    "El acceso a su cuenta FIMSE estará disponible próximamente. Mientras tanto, contáctenos para recibir atención personalizada.",
};

export default function AccesoPage() {
  return (
    <>
      <Navbar />
      <main className="bg-base">
        <section className="flex min-h-[80vh] items-center bg-lav pt-[108px]">
          <div className="mx-auto w-full max-w-editorial px-6 py-24 text-center lg:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo">
              <Lock className="h-7 w-7 text-white" strokeWidth={1.5} />
            </div>
            <p className="label mt-8 text-indigo">Acceso a su Cuenta</p>
            <h1 className="heading mx-auto mt-5 max-w-2xl text-[clamp(2.5rem,6vw,4.5rem)] text-ink text-balance">
              Próximamente
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[18px] font-light leading-[1.7] text-muted">
              Estamos trabajando en el portal de acceso a su cuenta. Muy pronto
              podrá consultar su patrimonio en línea. Mientras tanto, nuestro
              equipo está a sus órdenes.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-indigo"
              >
                Contáctenos
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-8 py-4 text-[14px] font-medium text-ink transition-colors hover:border-ink/40"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                Volver al inicio
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
