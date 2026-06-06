import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/SmoothScroll";
import AnalisisNav from "./AnalisisNav";

export default function AnalisisShell({
  eyebrow = "Análisis",
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="bg-base">
        <section className="bg-lav pt-[108px]">
          <div className="mx-auto max-w-editorial px-6 py-14 lg:px-8 lg:py-20">
            <Reveal>
              <p className="label text-indigo">{eyebrow}</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="heading mt-5 max-w-3xl text-[clamp(2.4rem,5.5vw,4rem)] text-ink text-balance">
                {title}
              </h1>
            </Reveal>
            {subtitle && (
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-2xl text-[17px] font-light leading-[1.7] text-muted">
                  {subtitle}
                </p>
              </Reveal>
            )}
            <AnalisisNav />
          </div>
        </section>

        {children}
      </main>
      <Footer />
    </>
  );
}
