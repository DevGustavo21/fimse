import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NormatividadContent from "@/components/NormatividadContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Normatividad · FIMSE",
  description:
    "Normatividad FIMSE: guía de inversión, cuestionarios de perfil del cliente y KYC, disposiciones de carácter general, Ley del Mercado de Valores y recursos de CONDUSEF.",
};

export default function NormatividadPage() {
  return (
    <>
      <Navbar />
      <NormatividadContent />
      <Footer />
    </>
  );
}
