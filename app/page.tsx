import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import {
  Analisis,
  Banda,
  CTAFinal,
  InformacionCorporativa,
  IntroStats,
  Oportunidades,
} from "@/components/Sections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-base">
      <Navbar />
      <Hero />
      <IntroStats />
      <Oportunidades />
      <Banda />
      <InformacionCorporativa />
      <Analisis />
      <CTAFinal />
      <Footer />
    </main>
  );
}
