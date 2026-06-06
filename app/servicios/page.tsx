import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ServiciosContent from "@/components/ServiciosContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Servicios · FIMSE",
  description:
    "Servicios de asesoría de inversión independiente de FIMSE: gestión de cartera, asesoramiento técnico, acceso a productos financieros, consultoría normativa y capacitación especializada.",
};

export default function ServiciosPage() {
  return (
    <>
      <Navbar />
      <ServiciosContent />
      <Footer />
    </>
  );
}
