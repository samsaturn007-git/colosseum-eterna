"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  accent?: "lime" | "pink" | "cyan" | "purple";
}

const accentColors = {
  lime: { text: "text-eterna-lime", bg: "bg-eterna-lime", shadow: "drop-shadow-[0_0_30px_rgba(212,255,0,0.5)]" },
  pink: { text: "text-eterna-neon-pink", bg: "bg-eterna-neon-pink", shadow: "drop-shadow-[0_0_30px_rgba(255,0,102,0.5)]" },
  cyan: { text: "text-eterna-cyan", bg: "bg-eterna-cyan", shadow: "drop-shadow-[0_0_30px_rgba(0,255,224,0.5)]" },
  purple: { text: "text-eterna-neon-purple", bg: "bg-eterna-neon-purple", shadow: "drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]" },
};

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  accent = "lime",
}: SectionHeadingProps) {
  useGsapRegister();
  const ref = useRef<HTMLDivElement>(null);
  const colors = accentColors[accent];

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      // Aggressive staggered entrance
      gsap.from(ref.current!.children, {
        y: 80,
        opacity: 0,
        rotation: 3,
        stagger: 0.12,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={`mb-20 ${align === "center" ? "text-center" : "text-left"}`}
    >
      {/* Label with brutalist bar */}
      <div className={`inline-flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
        <motion.span 
          className={`w-12 h-1 ${colors.bg}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        />
        <span className={`text-[10px] font-heading font-black tracking-[0.4em] ${colors.text} uppercase`}>
          {label}
        </span>
        <motion.span 
          className={`w-12 h-1 ${colors.bg}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        />
      </div>

      {/* MASSIVE TITLE */}
      <h2 className={`font-heading text-display font-black uppercase text-eterna-text ${colors.shadow}`}
        style={{ lineHeight: "0.85", letterSpacing: "-0.05em" }}
      >
        {title.split(" ").map((word, i) => (
          <span key={i} className={i === title.split(" ").length - 1 ? colors.text : ""}>
            {word}{" "}
          </span>
        ))}
      </h2>

      {subtitle && (
        <motion.p 
          className="mt-6 text-lg text-eterna-text-dim max-w-2xl mx-auto font-heading font-medium uppercase tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          style={{ lineHeight: "1.4" }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Decorative underline */}
      <motion.div 
        className={`mt-8 mx-auto h-[3px] ${colors.bg}`}
        style={{ width: align === "center" ? "80px" : "120px" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
      />
    </div>
  );
}
