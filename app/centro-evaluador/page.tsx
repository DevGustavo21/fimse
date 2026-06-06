import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import CentroEvaluadorContent from "@/components/CentroEvaluadorContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Centro Evaluador · FIMSE",
  description:
    "Centro Evaluador FIMSE acreditado por CONOCER con validez de la SEP. Certificación en los estándares EC0076, EC0217.01 y EC1253. Cédula de acreditación CE00021-OC 122-22.",
};

export default function CentroEvaluadorPage() {
  return (
    <>
      <Navbar />
      <CentroEvaluadorContent />
      <Footer />
    </>
  );
}
