import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import AboutPreview from "@/components/home/AboutPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import StatsCounter from "@/components/home/StatsCounter";
import ClientCarousel from "@/components/home/ClientCarousel";
import Testimonials from "@/components/home/Testimonials";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <AboutPreview />
      <WhyChooseUs />
      <StatsCounter />
      <Testimonials />
      <FAQSection />
      <ClientCarousel />
      <CTASection />
    </>
  );
}
