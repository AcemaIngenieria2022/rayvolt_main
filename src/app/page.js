import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Banner from "@/components/sections/Banner";
import Servicios from "@/components/sections/Servicios";
import AppSeccion from "@/components/sections/AppSeccion";
import Expansion from "@/components/sections/Expansion";
import Contacto from "@/components/sections/Contacto";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Banner />
        <Servicios />
        <AppSeccion />
        <Expansion />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
