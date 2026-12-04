import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FormularioCuenta from "@/components/sections/FormularioCuenta";
import { funciones } from "@/data/contenido";

export const metadata = {
  title: "Login | Ray Volt",
};

export default function LoginPage() {
  // Mientras el login esté desactivado, esta página no existe (404).
  if (!funciones.mostrarLogin) notFound();

  return (
    <>
      <Navbar />
      <main>
        <FormularioCuenta />
      </main>
      <Footer />
    </>
  );
}
