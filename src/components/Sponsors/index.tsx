"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import SectionHeading from "@/components/ui/SectionHeading";

// Placeholder sponsor data — replace with real logos
const sponsors = {
  title: [
    { name: "TechNova", tier: "Title", accent: "#d4ff00" },
    { name: "GreenGrid AI", tier: "Title", accent: "#d4ff00" },
  ],
  gold: [
    { name: "EcoVault", tier: "Gold", accent: "#f59e0b" },
    { name: "NatureLab", tier: "Gold", accent: "#f59e0b" },
    { name: "CircuitRoot", tier: "Gold", accent: "#f59e0b" },
  ],
  silver: [
    { name: "DataSprout", tier: "Silver", accent: "#a3a3a3" },
    { name: "LeafByte", tier: "Silver", accent: "#a3a3a3" },
    { name: "SolarMinds", tier: "Silver", accent: "#a3a3a3" },
    { name: "BioChip", tier: "Silver", accent: "#a3a3a3" },
  ],
};

function SponsorLogo({ name, tier, accent }: { name: string; tier: string; accent: string }) {
  const sizes = {
    Title: { width: "180px", height: "90px", fontSize: "1rem" },
    Gold: { width: "150px", height: "75px", fontSize: "0.875rem" },
    Silver: { width: "120px", height: "60px", fontSize: "0.75rem" },
  };
  const size = sizes[tier as keyof typeof sizes] || sizes.Silver;

  return (
    <motion.div
      className="relative bg-eterna-deep border-4 flex items-center justify-center group cursor-pointer"
      style={{ 
        width: size.width, 
        height: size.height,
        borderColor: `${accent}60`,
        boxShadow: `4px 4px 0 ${accent}30`,
      }}
      whileHover={{ 
        x: -3, 
        y: -3, 
        boxShadow: `8px 8px 0 ${accent}`,
        borderColor: accent,
      }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      {/* Corner accent */}
      <div 
        className="absolute top-1 right-1 w-2 h-2"
        style={{ background: accent }}
      />
      <span 
        className="font-heading font-black uppercase tracking-wider group-hover:text-current transition-colors"
        style={{ fontSize: size.fontSize, color: accent }}
      >
        {name}
      </span>
    </motion.div>
  );
}

export default function Sponsors() {
  useGsapRegister();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const rows = sectionRef.current!.querySelectorAll(".sponsor-row");
      rows.forEach((row, i) => {
        gsap.from(row.children, {
          y: 50,
          opacity: 0,
          rotate: i % 2 === 0 ? -3 : 3,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sponsors"
      className="relative py-40 px-6 overflow-hidden"
      aria-labelledby="sponsors-heading"
    >
      {/* Circuit pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-15 pointer-events-none" />

      {/* Floating section number */}
      <div className="absolute top-10 right-10 text-[15rem] font-heading font-black text-eterna-lime/[0.03] leading-none pointer-events-none select-none">
        04
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          label="Partners"
          title="Sponsors"
          subtitle="ETERNA is made possible by visionaries who believe technology should serve life."
          accent="lime"
        />

        {/* Title Sponsors */}
        <div className="mb-16">
          <div className="flex items-center gap-4 justify-center mb-8">
            <div className="w-12 h-1 bg-eterna-lime" />
            <p className="text-sm font-heading font-black tracking-[0.3em] text-eterna-lime uppercase">
              Title Sponsors
            </p>
            <div className="w-12 h-1 bg-eterna-lime" />
          </div>
          <div className="sponsor-row flex flex-wrap justify-center gap-8">
            {sponsors.title.map((s) => (
              <SponsorLogo key={s.name} name={s.name} tier={s.tier} accent={s.accent} />
            ))}
          </div>
        </div>

        {/* Brutalist Divider */}
        <div className="flex items-center gap-4 justify-center mb-16">
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-eterna-lime/30 to-transparent" />
          <div className="w-3 h-3 bg-eterna-lime/40" />
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-eterna-lime/30 to-transparent" />
        </div>

        {/* Gold Sponsors */}
        <div className="mb-16">
          <p className="text-center text-[10px] font-heading font-black tracking-[0.4em] text-amber-500 uppercase mb-8">
            Gold Sponsors
          </p>
          <div className="sponsor-row flex flex-wrap justify-center gap-6">
            {sponsors.gold.map((s) => (
              <SponsorLogo key={s.name} name={s.name} tier={s.tier} accent={s.accent} />
            ))}
          </div>
        </div>

        {/* Silver Sponsors */}
        <div>
          <p className="text-center text-[10px] font-heading font-black tracking-[0.4em] text-neutral-400 uppercase mb-8">
            Silver Sponsors
          </p>
          <div className="sponsor-row flex flex-wrap justify-center gap-5">
            {sponsors.silver.map((s) => (
              <SponsorLogo key={s.name} name={s.name} tier={s.tier} accent={s.accent} />
            ))}
          </div>
        </div>

        {/* BECOME A SPONSOR CTA */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="#contact"
            className="inline-block bg-eterna-deep border-4 border-eterna-lime px-10 py-5 font-heading font-black uppercase tracking-widest text-eterna-lime text-sm relative group"
            style={{ boxShadow: "6px 6px 0 #00ff41" }}
            whileHover={{ x: -4, y: -4, boxShadow: "10px 10px 0 #d4ff00" }}
            whileTap={{ x: 2, y: 2 }}
          >
            <span className="relative z-10">Become A Sponsor</span>
            <div className="absolute inset-0 bg-eterna-lime opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute inset-0 flex items-center justify-center font-heading font-black uppercase tracking-widest text-eterna-deep text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              Become A Sponsor
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
