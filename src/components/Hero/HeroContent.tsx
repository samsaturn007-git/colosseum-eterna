"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";

const storyLines = [
  "Where circuits meet roots",
  "Where code becomes culture", 
  "Where innovation grows wild",
];

export default function HeroContent() {
  useGsapRegister();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const [glitchActive, setGlitchActive] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Cycle through story lines
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStory((prev) => (prev + 1) % storyLines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Random glitch effect
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 100);
    }, 3500);
    return () => clearInterval(glitchInterval);
  }, []);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Brutalist entrance - aggressive
      gsap.from(titleRef.current, {
        y: 200,
        rotation: -5,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        delay: 0.1,
      });

      // Theme badge slide
      gsap.from(themeRef.current, {
        x: -200,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.4,
      });

      // Tagline
      gsap.from(taglineRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.6,
      });

      // CTAs
      gsap.from(ctaRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        delay: 0.8,
      });

      // Scroll indicator
      gsap.from(scrollIndicatorRef.current, {
        opacity: 0,
        duration: 1,
        delay: 1.5,
      });

      // Scroll-driven parallax with insane rotation
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "70% top",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          if (titleRef.current) {
            titleRef.current.style.transform = `translateY(${progress * -200}px) rotate(${progress * -8}deg) scale(${1 - progress * 0.3})`;
            titleRef.current.style.opacity = `${1 - progress * 1.8}`;
          }
          if (taglineRef.current) {
            taglineRef.current.style.transform = `translateY(${progress * -100}px)`;
            taglineRef.current.style.opacity = `${1 - progress * 2.5}`;
          }
          if (ctaRef.current) {
            ctaRef.current.style.opacity = `${1 - progress * 3}`;
          }
          if (scrollIndicatorRef.current) {
            scrollIndicatorRef.current.style.opacity = `${1 - progress * 5}`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center overflow-hidden">
      {/* AGGRESSIVE CORNER ACCENTS - BRUTALIST */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-[6px] border-t-[6px] border-eterna-lime opacity-60" />
      <div className="absolute top-8 left-8 w-16 h-16 border-l-4 border-t-4 border-eterna-neon-pink opacity-40 translate-x-4 translate-y-4" />
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-[6px] border-b-[6px] border-eterna-neon opacity-60" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-4 border-b-4 border-eterna-cyan opacity-40 -translate-x-4 -translate-y-4" />

      {/* FLOATING CIRCUIT GRID */}
      <div 
        className="absolute inset-0 circuit-pattern opacity-30 pointer-events-none"
        style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
      />

      {/* DIAGONAL STRIPE OVERLAY */}
      <div className="absolute inset-0 stripe-pattern pointer-events-none" />

      {/* Theme Badge - HYPER BRUTALIST */}
      <div ref={themeRef} className="mb-6">
        <motion.div
          className="inline-flex items-center gap-4 px-8 py-4 bg-eterna-deep border-4 border-eterna-lime shadow-brutal"
          whileHover={{ scale: 1.05, rotate: -2, boxShadow: "12px 12px 0 #d4ff00" }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <motion.span
            className="w-4 h-4 bg-eterna-lime animate-pulse-glow"
            animate={{ rotate: [0, 90, 180, 270, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <span className="text-label font-heading font-black tracking-[0.4em] text-eterna-lime uppercase">
            ETERNA・2025
          </span>
          <motion.span
            className="w-4 h-4 bg-eterna-neon-pink animate-pulse-glow"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Main Title - MASSIVE BRUTALIST WITH GLITCH */}
      <h1
        ref={titleRef}
        className={`font-heading font-black uppercase mb-4 relative ${glitchActive ? 'animate-glitch' : ''}`}
      >
        {/* Stacked shadow layers for depth */}
        <span 
          className="absolute inset-0 text-eterna-neon-pink opacity-50 -translate-x-2 translate-y-2 blur-[1px]"
          style={{ fontSize: "clamp(6rem, 20vw, 18rem)", lineHeight: "0.78", letterSpacing: "-0.08em" }}
        >
          COLOS<br/>SEUM
        </span>
        <span 
          className="absolute inset-0 text-eterna-cyan opacity-30 translate-x-2 -translate-y-2 blur-[1px]"
          style={{ fontSize: "clamp(6rem, 20vw, 18rem)", lineHeight: "0.78", letterSpacing: "-0.08em" }}
        >
          COLOS<br/>SEUM
        </span>
        
        {/* Main text */}
        <span 
          className="relative block text-eterna-text drop-shadow-[0_0_60px_rgba(212,255,0,0.4)]"
          style={{ fontSize: "clamp(6rem, 20vw, 18rem)", lineHeight: "0.78", letterSpacing: "-0.08em" }}
        >
          COLOS
        </span>
        <span 
          className="relative block text-eterna-lime drop-shadow-[0_0_80px_rgba(212,255,0,0.7)] neon-text-lime"
          style={{ fontSize: "clamp(6rem, 20vw, 18rem)", lineHeight: "0.78", letterSpacing: "-0.08em" }}
        >
          SEUM
        </span>
      </h1>

      {/* Glitchy decorative line */}
      <div className="relative w-48 md:w-64 h-2 mb-8">
        <div className="absolute inset-0 bg-eterna-lime" />
        <motion.div 
          className="absolute inset-0 bg-eterna-neon-pink"
          animate={{ x: [0, 5, -5, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
        />
        <motion.div 
          className="absolute inset-0 bg-eterna-cyan"
          animate={{ x: [0, -5, 5, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 3.5 }}
        />
      </div>

      {/* Rotating Story Taglines */}
      <div ref={taglineRef} className="h-16 mb-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStory}
            className="text-xl md:text-3xl text-eterna-text font-heading font-bold uppercase tracking-tight"
            initial={{ y: 50, opacity: 0, rotateX: -90 }}
            animate={{ y: 0, opacity: 1, rotateX: 0 }}
            exit={{ y: -50, opacity: 0, rotateX: 90 }}
            transition={{ duration: 0.5 }}
            style={{ lineHeight: '1.1' }}
          >
            <span className="text-eterna-text-dim">{storyLines[currentStory].split(" ").slice(0, 2).join(" ")} </span>
            <span className="text-eterna-lime">{storyLines[currentStory].split(" ").slice(2).join(" ")}</span>
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Date/Location Badge */}
      <motion.div 
        className="mb-10 flex items-center gap-6 text-sm font-heading font-bold uppercase tracking-widest text-eterna-text-dim"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-eterna-neon animate-pulse-glow" />
          March 15-17
        </span>
        <span className="w-8 h-[2px] bg-eterna-surface-light" />
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 bg-eterna-neon-pink animate-pulse-glow" />
          48 Hours
        </span>
      </motion.div>

      {/* CTAs - HYPER BRUTALIST BUTTONS */}
      <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 items-center">
        <motion.a
          href="#events"
          className="group relative px-12 py-6 font-heading font-black text-lg tracking-wider uppercase overflow-hidden bg-eterna-lime text-eterna-deep border-4 border-eterna-lime shadow-brutal"
          whileHover={{ x: 6, y: 6, boxShadow: "0 0 0 #d4ff00" }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <span className="relative z-10 flex items-center gap-3">
            ENTER THE ARENA
            <motion.span 
              className="inline-block"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
          <motion.div
            className="absolute inset-0 bg-eterna-neon"
            initial={{ x: "-100%", skewX: -15 }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>

        <motion.a
          href="#about"
          className="relative px-12 py-6 font-heading font-black text-lg tracking-wider uppercase border-4 border-eterna-text text-eterna-text overflow-hidden group"
          whileHover={{ x: -6, y: 6 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 group-hover:text-eterna-deep transition-colors">Explore</span>
          <motion.div
            className="absolute inset-0 bg-eterna-text"
            initial={{ y: "100%" }}
            whileHover={{ y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>
      </div>

      {/* Floating NEON PARTICLES - Cyberpunk aesthetic */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute ${
            i % 4 === 0 ? 'w-2 h-2 bg-eterna-lime' : 
            i % 4 === 1 ? 'w-3 h-3 bg-eterna-neon-pink' : 
            i % 4 === 2 ? 'w-2 h-2 bg-eterna-cyan' : 'w-1 h-1 bg-eterna-neon-purple'
          }`}
          style={{
            left: `${10 + i * 12}%`,
            top: `${15 + (i % 5) * 18}%`,
            boxShadow: `0 0 20px currentColor`,
          }}
          animate={{ 
            y: [0, -30, 0], 
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ 
            duration: 3 + i * 0.5, 
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* Scroll Indicator - BRUTALIST */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <motion.div
          className="w-[3px] h-20 bg-gradient-to-b from-eterna-lime via-eterna-cyan to-transparent"
          animate={{ scaleY: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.span 
          className="text-xs font-heading font-black text-eterna-lime tracking-[0.4em] uppercase"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          SCROLL
        </motion.span>
      </div>

      {/* Corner number indicators - Editorial style */}
      <div className="absolute top-20 right-12 text-[10rem] font-heading font-black text-eterna-lime/5 leading-none pointer-events-none">
        01
      </div>
      <div className="absolute bottom-20 left-12 text-[8rem] font-heading font-black text-eterna-neon-pink/5 leading-none pointer-events-none">
        {"//"}
      </div>
    </div>
  );
}
