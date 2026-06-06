import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ConsultasContent from "@/components/ConsultasContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Consultas y Aclaraciones · FIMSE",
  description:
    "¿Tiene dudas o aclaraciones? Contacte a FIMSE al 800 375 1921 o envíe un mensaje. Todos los mensajes son referidos al Encargado del Cumplimiento Regulatorio.",
};

export default function ContactoPage() {
  return (
    <>
      <Navbar />
      <ConsultasContent />
      <Footer />
    </>
  );
}
