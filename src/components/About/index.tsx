"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import MarqueeText from "@/components/ui/MarqueeText";

const pillars = [
  {
    number: "01",
    title: "INNOVATE",
    subtitle: "Break Every Limit",
    description:
      "Push beyond conventional limits. Every line of code, every circuit, every idea challenges the status quo.",
    accent: "#d4ff00",
  },
  {
    number: "02",
    title: "COLLABORATE",
    subtitle: "Build Together",
    description:
      "Tech isn't solo. Join forces with brilliant minds across domains and create something extraordinary.",
    accent: "#ff0066",
  },
  {
    number: "03",
    title: "DOMINATE",
    subtitle: "Code That Wins",
    description:
      "Solutions that resonate beyond the hackathon. Build technology that shapes the future.",
    accent: "#00ffe0",
  },
];

export default function About() {
  useGsapRegister();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Title clip-path reveal
      gsap.from(titleRef.current, {
        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          once: true,
        },
      });

      // Content asymmetric slide
      gsap.from(contentRef.current, {
        x: -100,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Pillar cards - staggered with rotation
      pillarRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          y: 80,
          rotation: i % 2 === 0 ? -5 : 5,
          opacity: 0,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          delay: i * 0.15,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-40 px-6 overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Marquee background text */}
      <div className="absolute top-1/4 left-0 w-full pointer-events-none">
        <MarqueeText text="ETERNA・TECH・FEST・" className="text-eterna-lime" size="xl" />
      </div>

      {/* AGGRESSIVE grid background */}
      <div className="absolute inset-0 circuit-pattern opacity-25 pointer-events-none" />

      {/* Floating section number */}
      <div className="absolute top-10 left-10 text-[15rem] font-heading font-black text-eterna-neon-pink/[0.03] leading-none pointer-events-none select-none">
        01
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Brutalist section header */}
        <div ref={titleRef} className="mb-24">
          <div className="flex items-center gap-6 mb-8">
            <motion.div 
              className="w-20 h-1 bg-eterna-lime"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
            />
            <span className="text-[10px] font-heading font-black tracking-[0.4em] text-eterna-lime uppercase">
              The Origin Story
            </span>
          </div>
          <h2 className="font-heading font-black uppercase text-eterna-text mb-8" 
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: '0.85', letterSpacing: '-0.05em' }}
          >
            What is{" "}
            <span className="text-eterna-lime drop-shadow-[0_0_60px_rgba(212,255,0,0.5)] neon-text-lime">
              COLOSSEUM
            </span>
            <span className="text-eterna-neon-pink">?</span>
          </h2>
        </div>

        {/* Asymmetric content layout */}
        <div ref={contentRef} className="grid lg:grid-cols-2 gap-16 mb-32">
          <div className="space-y-8">
            <p className="text-2xl md:text-3xl font-heading font-black text-eterna-text uppercase tracking-tight" style={{ lineHeight: '1.1' }}>
              The <span className="text-eterna-lime">Ultimate</span> Tech{" "}
              <span className="text-eterna-neon-pink">Arena</span>
            </p>
            <p className="text-lg text-eterna-text-dim leading-relaxed">
              COLOSSEUM isn&apos;t just another tech fest — it&apos;s a <span className="text-eterna-lime font-bold">battleground for innovation</span>, where the brightest minds collide in intense competition across cutting-edge domains.
            </p>
            <p className="text-lg text-eterna-text-dim leading-relaxed">
              From <span className="text-eterna-neon font-bold">AI challenges</span> to <span className="text-eterna-neon-pink font-bold">hardware hacks</span>, from <span className="text-eterna-neon-purple font-bold">cybersecurity</span> warfare to <span className="text-eterna-cyan font-bold">design sprints</span> — this is where talent meets opportunity.
            </p>

            {/* Decorative brutal line */}
            <div className="flex items-center gap-4 py-4">
              <div className="w-16 h-1 bg-eterna-lime" />
              <div className="w-8 h-1 bg-eterna-neon-pink" />
              <div className="w-4 h-1 bg-eterna-cyan" />
            </div>
          </div>

          {/* BRUTALIST STATS GRID */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: "48", label: "Hours of\nChaos", accent: "#d4ff00" },
              { value: "15+", label: "Events Across\nDomains", accent: "#00ff41" },
              { value: "500+", label: "Innovators\nCompeting", accent: "#ff0066" },
              { value: "₹1L+", label: "Prize\nPool", accent: "#a855f7" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="relative bg-eterna-deep border-4 p-8 group"
                style={{ 
                  borderColor: stat.accent,
                  boxShadow: `6px 6px 0 ${stat.accent}40`,
                }}
                whileHover={{ 
                  x: -4, 
                  y: -4,
                  boxShadow: `10px 10px 0 ${stat.accent}`,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {/* Large background number */}
                <div 
                  className="absolute -top-4 -right-2 font-heading font-black text-6xl leading-none pointer-events-none"
                  style={{ color: stat.accent, opacity: 0.1 }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div 
                  className="text-5xl font-heading font-black mb-3"
                  style={{ color: stat.accent }}
                >
                  {stat.value}
                </div>
                <div className="text-[10px] font-heading font-bold text-eterna-text-dim uppercase whitespace-pre-line tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Three Pillars - HYPER BRUTALIST CARDS */}
        <div className="space-y-12">
          <h3 className="text-4xl font-heading font-black uppercase text-eterna-text tracking-tight">
            Core <span className="text-eterna-lime">Principles</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                ref={(el) => { pillarRefs.current[i] = el; }}
                className="relative bg-eterna-deep border-4 p-10 group"
                style={{ 
                  borderColor: pillar.accent,
                  boxShadow: `8px 8px 0 ${pillar.accent}40`,
                }}
                whileHover={{ 
                  y: -12, 
                  x: i % 2 === 0 ? -6 : 6,
                  boxShadow: `12px 12px 0 ${pillar.accent}`,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                {/* Number badge - AGGRESSIVE positioning */}
                <div 
                  className="absolute -top-8 -left-8 w-20 h-20 border-4 border-eterna-deep flex items-center justify-center"
                  style={{ background: pillar.accent }}
                >
                  <span className="text-3xl font-heading font-black text-eterna-deep">
                    {pillar.number}
                  </span>
                </div>

                {/* Corner accent */}
                <div 
                  className="absolute top-2 right-2 w-4 h-4"
                  style={{ background: pillar.accent }}
                />

                <h4 
                  className="font-heading text-3xl font-black mb-3 uppercase tracking-tight mt-4"
                  style={{ color: pillar.accent, lineHeight: "0.9" }}
                >
                  {pillar.title}
                </h4>
                <p className="text-[10px] font-heading font-black text-eterna-text-dim mb-6 uppercase tracking-[0.3em]">
                  {pillar.subtitle}
                </p>
                <p className="text-sm text-eterna-text-dim leading-relaxed">
                  {pillar.description}
                </p>

                {/* Bottom decorative line */}
                <div 
                  className="absolute bottom-0 left-0 w-full h-1"
                  style={{ background: `linear-gradient(90deg, ${pillar.accent}, transparent)` }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
