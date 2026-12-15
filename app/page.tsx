import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import VisionMissionSection from '@/components/VisionMissionSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import IndustriesSection from '@/components/IndustriesSection';
import ProcessSection from '@/components/ProcessSection';
import EcommerceSection from '@/components/EcommerceSection';
import ProductsSection from '@/components/ProductsSection';
import InvestmentSection from '@/components/InvestmentSection';
import PartnersSection from '@/components/PartnersSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <VisionMissionSection />
        <WhyChooseSection />
        <IndustriesSection />
        <ProcessSection />
        <EcommerceSection />
        <ProductsSection />
        <InvestmentSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

