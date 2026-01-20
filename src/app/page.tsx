import Header from "@/components/Header";
import Link from "next/link";
import Hero from "@/components/Hero";
import Capability from "@/components/Capability";
import ProductEcosystem from "@/components/ProductEcosystem";
import Trust from "@/components/Trust";
import Footer from "@/components/Footer";
import TeamCarousel from "@/components/TeamCarousel";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Capability />
      <ProductEcosystem />
      <Trust />

      {/* Team Section */}
      <section id="team">
        <TeamCarousel />
      </section>

      <Footer />
    </main>
  );
}
