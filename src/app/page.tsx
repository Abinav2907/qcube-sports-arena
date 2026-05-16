import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SportsSection from "@/components/SportsSection";
import FootballSection from "@/components/FootballSection";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Coaching from "@/components/Coaching";
import Membership from "@/components/Membership";
import Schedule from "@/components/Schedule";
import Tournament from "@/components/Tournament";
import GalleryPreview from "@/components/GalleryPreview";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Maps from "@/components/Maps";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="bg-[#070707] text-white overflow-hidden">

      <Navbar />

      <Hero />

      <SportsSection />

      <FootballSection />

      <Features />

      <Stats />

      <Coaching />

      <Membership />

      <Schedule />

      <Tournament />

      <GalleryPreview />

      <Pricing />

      <CTA />

      <Testimonials />

      <ContactSection />

      <Maps />

      <Footer />

      <FloatingWhatsApp />

    </main>
  );
}