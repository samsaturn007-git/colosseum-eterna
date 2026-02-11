"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import SectionHeading from "@/components/ui/SectionHeading";
import scheduleData from "@/data/schedule.json";

const typeColors: Record<string, { bg: string; text: string; accent: string }> = {
  ceremony: { bg: "#d4ff00", text: "#050a08", accent: "#d4ff00" },
  hackathon: { bg: "#00ffe0", text: "#050a08", accent: "#00ffe0" },
  competition: { bg: "#00ff41", text: "#050a08", accent: "#00ff41" },
  talk: { bg: "#a855f7", text: "#050a08", accent: "#a855f7" },
  workshop: { bg: "#3b82f6", text: "#050a08", accent: "#3b82f6" },
  cultural: { bg: "#ff0066", text: "#050a08", accent: "#ff0066" },
  general: { bg: "#2a3530", text: "#e4f7e7", accent: "#e4f7e7" },
  expo: { bg: "#f59e0b", text: "#050a08", accent: "#f59e0b" },
};

export default function Schedule() {
  useGsapRegister();
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeDay, setActiveDay] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = timelineRef.current?.querySelectorAll(".timeline-item");
      if (items) {
        gsap.from(Array.from(items), {
          x: -80,
          opacity: 0,
          rotate: -3,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeDay]);

  return (
    <section
      ref={sectionRef}
      id="schedule"
      className="relative py-40 px-6 overflow-hidden"
      aria-labelledby="schedule-heading"
    >
      {/* Circuit pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-15 pointer-events-none" />

      {/* Floating section number */}
      <div className="absolute top-10 left-10 text-[15rem] font-heading font-black text-eterna-neon-pink/[0.03] leading-none pointer-events-none select-none">
        03
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          label="Plan"
          title="Schedule"
          subtitle="Three days of innovation, culture, and competition."
          accent="pink"
        />

        {/* BRUTALIST DAY TABS */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {scheduleData.map((day, i) => (
            <motion.button
              key={day.day}
              onClick={() => setActiveDay(i)}
              className={`relative px-8 py-4 font-heading text-sm font-black uppercase tracking-wider transition-all border-4 ${
                activeDay === i
                  ? "bg-eterna-lime text-eterna-deep border-eterna-lime"
                  : "bg-eterna-deep text-eterna-text border-eterna-surface-light hover:border-eterna-lime/50"
              }`}
              style={{ 
                boxShadow: activeDay === i ? "6px 6px 0 #00ff41" : "4px 4px 0 rgba(212,255,0,0.2)",
              }}
              whileHover={{ x: -3, y: -3 }}
              whileTap={{ x: 1, y: 1 }}
              aria-pressed={activeDay === i}
            >
              <span className="block text-[10px] opacity-60 mb-1">
                {day.date}
              </span>
              <span className="block">{day.day}</span>
            </motion.button>
          ))}
        </div>

        {/* BRUTALIST TIMELINE */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            ref={timelineRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            {/* Aggressive vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-eterna-lime via-eterna-cyan/30 to-transparent" />

            <div className="space-y-4">
              {scheduleData[activeDay].events.map((event, i) => {
                const colors = typeColors[event.type] || typeColors.general;
                return (
                  <motion.div
                    key={`${event.time}-${event.title}`}
                    className="timeline-item relative flex gap-8 group"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.5 }}
                  >
                    {/* Timeline node - BRUTALIST */}
                    <div className="relative flex-shrink-0 mt-8 z-10">
                      <div 
                        className="w-4 h-4 border-4 border-eterna-deep group-hover:scale-125 transition-transform"
                        style={{ background: colors.accent }}
                      />
                    </div>

                    {/* BRUTALIST CARD */}
                    <div 
                      className="flex-1 bg-eterna-deep border-4 border-eterna-surface-light p-6 group-hover:border-eterna-lime/50 transition-all"
                      style={{ boxShadow: "6px 6px 0 rgba(212,255,0,0.1)" }}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                        {/* Time badge */}
                        <span className="text-lg font-heading font-black text-eterna-lime tracking-wider">
                          {event.time}
                        </span>
                        {/* Type badge - BRUTALIST */}
                        <span
                          className="text-[10px] font-heading font-black uppercase tracking-[0.2em] px-3 py-1.5 border-2 w-fit"
                          style={{ 
                            background: colors.bg, 
                            color: colors.text,
                            borderColor: colors.accent,
                          }}
                        >
                          {event.type}
                        </span>
                      </div>
                      <h4 className="font-heading text-xl font-black uppercase text-eterna-text mb-2 tracking-tight" style={{ lineHeight: '1.1' }}>
                        {event.title}
                      </h4>
                      <p className="text-sm text-eterna-text-dim flex items-center gap-2">
                        <span className="w-2 h-2 bg-eterna-text-dim/30" />
                        {event.venue}
                      </p>

                      {/* Event number */}
                      <div 
                        className="absolute top-3 right-4 text-5xl font-heading font-black pointer-events-none"
                        style={{ color: colors.accent, opacity: 0.06 }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
