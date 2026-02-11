"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

interface MarqueeTextProps {
  text: string;
  reverse?: boolean;
  speed?: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeStyles = {
  sm: "text-4xl md:text-5xl",
  md: "text-6xl md:text-7xl",
  lg: "text-7xl md:text-9xl",
  xl: "text-8xl md:text-[12rem]",
};

export default function MarqueeText({
  text,
  reverse = false,
  speed = 25,
  className = "",
  size = "lg",
}: MarqueeTextProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`marquee ${reverse ? "marquee-reverse" : ""}`} ref={marqueeRef}>
      <motion.div 
        className="marquee-content" 
        style={{ animationDuration: `${speed}s` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span 
            key={i} 
            className={`font-heading font-black ${sizeStyles[size]} uppercase tracking-tighter opacity-15 hover:opacity-25 transition-opacity ${className}`}
            style={{ 
              letterSpacing: "-0.05em",
              textShadow: "0 0 40px currentColor",
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
      <motion.div 
        className="marquee-content" 
        style={{ animationDuration: `${speed}s` }} 
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <span 
            key={i} 
            className={`font-heading font-black ${sizeStyles[size]} uppercase tracking-tighter opacity-15 ${className}`}
            style={{ 
              letterSpacing: "-0.05em",
              textShadow: "0 0 40px currentColor",
            }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
