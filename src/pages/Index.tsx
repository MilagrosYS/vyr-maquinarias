// src/pages/Index.tsx
import Navbar from "@/components/layout/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PartsCarousel from "@/components/sections/PartsCarousel";
import CTASection from "@/components/sections/CTASection";
import ClientsSection from "@/components/sections/ClientsSection";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";

const Index = () => {
  return (
    <main className="overflow-x-hidden relative">
      <Navbar/> 
      <HeroSection />
      <AboutSection />
      <PartsCarousel />
      <ServicesSection />
      <ClientsSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;