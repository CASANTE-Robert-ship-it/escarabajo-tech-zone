
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";

export default function Home() {
  return (
    <main>
      {/* Navegación principal */}
      <Navbar />

      {/* Portada de la tienda */}
      <Hero />

      {/* Beneficios para los clientes */}
      <Features />
    </main>
  );
}
