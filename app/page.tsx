import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Catalog } from "@/components/sections/Catalog";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Craftsmanship } from "@/components/sections/Craftsmanship";
import { StoreLocation } from "@/components/sections/StoreLocation";
import { ModalProvider } from "@/components/modals/ModalProvider";

export default function HomePage() {
  return (
    <ModalProvider>
      <Navbar />
      <main id="main-content" className="relative">
        <Hero />
        <Catalog />
        <HowItWorks />
        <Craftsmanship />
        <StoreLocation />
      </main>
      <Footer />
    </ModalProvider>
  );
}
