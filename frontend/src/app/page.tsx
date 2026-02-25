import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Capability from "@/components/Capability";
import ProductEcosystem from "@/components/ProductEcosystem";
import Trust from "@/components/Trust";
import EcommerceSection from "@/components/EcommerceSection";
import Footer from "@/components/Footer";
import TeamCarousel from "@/components/TeamCarousel";

import { JsonDB } from "@/lib/json-db";

export default async function Home() {
  const hero = await JsonDB.read("hero", undefined);
  const expertise = await JsonDB.read("expertise", []);
  const team = await JsonDB.read("team_data", []);
  const products = await JsonDB.read("products_data", []);

  // Map null image to undefined for Capability component if needed
  const expertiseData = expertise.map((item: any) => ({
    ...item,
    image: item.image || undefined
  }));

  return (
    <main>
      <Header />
      <Hero data={hero || undefined} />
      <Capability expertiseData={expertiseData} />
      <ProductEcosystem products={products} />
      <Trust />
      <EcommerceSection />

      {/* Team Section */}
      <section id="team">
        <TeamCarousel teamMembers={team} />
      </section>

      <Footer />
    </main>
  );
}
