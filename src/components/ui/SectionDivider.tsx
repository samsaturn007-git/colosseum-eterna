"use client";

import { motion } from "framer-motion";
import MarqueeText from "./MarqueeText";

interface SectionDividerProps {
  text?: string;
  variant?: "lime" | "neon" | "neon-pink" | "cyan" | "purple";
}

const variantStyles = {
  lime: { border: "border-eterna-lime", bg: "bg-eterna-lime", glow: "shadow-lime-glow", text: "text-eterna-lime" },
  neon: { border: "border-eterna-neon", bg: "bg-eterna-neon", glow: "shadow-neon-glow", text: "text-eterna-neon" },
  "neon-pink": { border: "border-eterna-neon-pink", bg: "bg-eterna-neon-pink", glow: "", text: "text-eterna-neon-pink" },
  cyan: { border: "border-eterna-cyan", bg: "bg-eterna-cyan", glow: "shadow-glow-md", text: "text-eterna-cyan" },
  purple: { border: "border-eterna-neon-purple", bg: "bg-eterna-neon-purple", glow: "", text: "text-eterna-neon-purple" },
};

export default function SectionDivider({
  text = "COLOSSEUM・2025・TECH・FEST・",
  variant = "lime"
}: SectionDividerProps) {
  const styles = variantStyles[variant];

  return (
    <div className="relative py-20 overflow-hidden">
      {/* AGGRESSIVE DIAGONAL LINES */}
      <div className={`absolute top-0 left-0 w-full h-full pointer-events-none`}>
        {/* Main thick line */}
        <motion.div 
          className={`absolute top-1/2 left-0 w-full h-[4px] ${styles.bg} transform -translate-y-1/2 ${styles.glow}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        
        {/* Diagonal slashes */}
        <div className={`absolute top-1/2 left-[5%] w-24 h-[3px] ${styles.bg} transform -translate-y-1/2 skew-x-[-45deg] opacity-60`} />
        <div className={`absolute top-1/2 left-[15%] w-16 h-[3px] ${styles.bg} transform -translate-y-1/2 skew-x-[-45deg] opacity-40`} />
        <div className={`absolute top-1/2 right-[5%] w-24 h-[3px] ${styles.bg} transform -translate-y-1/2 skew-x-[45deg] opacity-60`} />
        <div className={`absolute top-1/2 right-[15%] w-16 h-[3px] ${styles.bg} transform -translate-y-1/2 skew-x-[45deg] opacity-40`} />
      </div>

      {/* Marquee - BIGGER & BOLDER */}
      <div className="relative z-10">
        <MarqueeText text={text} className={styles.text} speed={20} />
      </div>

      {/* BRUTALIST Corner accents */}
      <div className={`absolute top-4 left-4 w-16 h-16 border-l-4 border-t-4 ${styles.border} opacity-50`} />
      <div className={`absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 ${styles.border} opacity-30 translate-x-4 translate-y-4`} />
      <div className={`absolute bottom-4 right-4 w-16 h-16 border-r-4 border-b-4 ${styles.border} opacity-50`} />
      <div className={`absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 ${styles.border} opacity-30 -translate-x-4 -translate-y-4`} />

      {/* Glitch artifacts */}
      <motion.div 
        className={`absolute top-1/2 left-1/4 w-2 h-8 ${styles.bg} opacity-20`}
        animate={{ y: [-10, 10, -10], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div 
        className={`absolute top-1/2 right-1/3 w-3 h-6 ${styles.bg} opacity-15`}
        animate={{ y: [10, -10, 10], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />
    </div>
  );
}
