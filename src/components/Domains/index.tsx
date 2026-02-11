"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import SectionHeading from "@/components/ui/SectionHeading";

const domains = [
  {
    id: "01",
    title: "Sustainable Tech",
    description:
      "Green computing, carbon-aware systems, and technology that regenerates rather than depletes.",
    icon: "☀",
    accent: "#00ffe0",
  },
  {
    id: "02",
    title: "Automation & AI",
    description:
      "Intelligent systems inspired by natural processes — adaptive, learning, and ethically grounded.",
    icon: "✦",
    accent: "#d4ff00",
  },
  {
    id: "03",
    title: "Smart Communities",
    description:
      "Connected ecosystems that enhance quality of life while preserving cultural identity.",
    icon: "◈",
    accent: "#ff0066",
  },
  {
    id: "04",
    title: "Healthcare & Access",
    description:
      "Technology that heals — making healthcare universally accessible through innovation.",
    icon: "♥",
    accent: "#a855f7",
  },
  {
    id: "05",
    title: "Energy & Environment",
    description:
      "Clean energy systems, environmental monitoring, and tech that protects our planet.",
    icon: "⚡",
    accent: "#00ff41",
  },
];

export default function Domains() {
  useGsapRegister();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Horizontal scroll-linked animation for the cards
      const cards = sectionRef.current!.querySelectorAll(".domain-card");
      cards.forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -100 : 100,
          opacity: 0,
          rotate: i % 2 === 0 ? -5 : 5,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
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
      id="domains"
      className="relative py-40 px-6 overflow-hidden"
      aria-labelledby="domains-heading"
    >
      {/* Circuit grid background */}
      <div className="absolute inset-0 circuit-pattern opacity-20 pointer-events-none" />

      {/* Floating section number */}
      <div className="absolute top-10 right-10 text-[15rem] font-heading font-black text-eterna-lime/[0.03] leading-none pointer-events-none select-none">
        02
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Focus Areas"
          title="Innovation Domains"
          subtitle="ETERNA channels innovation into domains where technology can truly serve life."
          accent="cyan"
        />

        {/* BRUTALIST ASYMMETRIC GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.title}
              className={`domain-card group relative bg-eterna-deep border-4 p-10 cursor-pointer ${
                i === 0 ? 'lg:col-span-2' : ''
              }`}
              style={{ 
                borderColor: domain.accent,
                boxShadow: `8px 8px 0 ${domain.accent}40`,
              }}
              whileHover={{ 
                y: -10, 
                x: i % 2 === 0 ? -5 : 5,
                boxShadow: `12px 12px 0 ${domain.accent}`,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {/* Large ID background */}
              <div 
                className="absolute top-2 right-4 font-heading font-black text-8xl leading-none pointer-events-none select-none"
                style={{ color: domain.accent, opacity: 0.08 }}
              >
                {domain.id}
              </div>

              {/* Icon badge */}
              <div 
                className="w-16 h-16 border-4 flex items-center justify-center text-3xl mb-6"
                style={{ 
                  borderColor: domain.accent,
                  background: `${domain.accent}15`,
                  color: domain.accent,
                }}
              >
                {domain.icon}
              </div>

              {/* Title */}
              <h3 
                className="font-heading text-2xl font-black uppercase mb-3 tracking-tight"
                style={{ color: domain.accent, lineHeight: '1' }}
              >
                {domain.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-eterna-text-dim leading-relaxed">
                {domain.description}
              </p>

              {/* Bottom accent bar */}
              <div 
                className="absolute bottom-0 left-0 w-0 h-1 group-hover:w-full transition-all duration-500"
                style={{ background: domain.accent }}
              />

              {/* Corner accents */}
              <div 
                className="absolute top-2 left-2 w-3 h-3"
                style={{ background: domain.accent }}
              />
              <div 
                className="absolute bottom-2 right-2 w-3 h-3"
                style={{ background: domain.accent }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
