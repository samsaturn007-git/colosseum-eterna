"use client";

import { useGsapRegister } from "@/hooks/useGsap";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Navbar from "@/components/Navbar";
import HeroScroll from "@/components/Hero/HeroScroll";
import About from "@/components/About";
import Events from "@/components/Events";
import Domains from "@/components/Domains";
import Schedule from "@/components/Schedule";
import Sponsors from "@/components/Sponsors";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/ui/SectionDivider";

export default function Home() {
  useGsapRegister();
  useSmoothScroll();

  return (
    <main className="relative">
      <Navbar />
      <HeroScroll />
      <SectionDivider text="ETERNA・TECH・FEST・2025・" variant="lime" />
      <About />
      <SectionDivider text="COMPETE・WIN・BUILD・CODE・" variant="neon" />
      <Events />
      <SectionDivider text="DOMAINS・CHALLENGES・INNOVATION・" variant="neon-pink" />
      <Domains />
      <Schedule />
      <Sponsors />
      <Footer />
    </main>
  );
}
