import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import DifferenceSection from "@/components/DifferenceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#243D30]">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <DifferenceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}