"use client";

import { useRef, useState, useEffect, lazy, Suspense } from "react";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import HeroContent from "./HeroContent";

const TreeScene = lazy(() => import("./TreeScene"));

export default function Hero() {
  useGsapRegister();
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!heroRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-[300vh]"
      aria-label="Hero — COLOSSEUM ETERNA"
    >
      {/* Sticky container for WebGL + content */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* WebGL Tree Scene (lazy loaded) */}
        <Suspense
          fallback={
            <div className="absolute inset-0 bg-gradient-eterna">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_rgba(0,229,200,0.15)_0%,_transparent_70%)]" />
            </div>
          }
        >
          <TreeScene scrollProgress={scrollProgress} />
        </Suspense>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-eterna-deep/30 via-transparent to-eterna-deep/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(10,26,20,0.6)_100%)] pointer-events-none" />

        {/* Hero Content */}
        <HeroContent />

        {/* Scroll progress energy line at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-eterna-cyan via-eterna-emerald to-eterna-gold"
            style={{
              width: `${scrollProgress * 100}%`,
              boxShadow: "0 0 20px rgba(0,229,200,0.5)",
              transition: "width 0.1s ease-out",
            }}
          />
        </div>
      </div>
    </section>
  );
}
