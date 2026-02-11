"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap, ScrollTrigger, useGsapRegister } from "@/hooks/useGsap";
import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "./EventCard";
import EventModal from "./EventModal";
import eventsData from "@/data/events.json";
import type { EventData } from "@/data/types";

export default function Events() {
  useGsapRegister();
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered card reveals
      const cards = sectionRef.current?.querySelectorAll('.event-card-wrapper');
      if (cards) {
        gsap.from(Array.from(cards), {
          y: 100,
          rotation: (i) => (i % 2 === 0 ? -5 : 5),
          opacity: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "expo.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="events"
      className="relative py-40 px-6 overflow-hidden"
      aria-labelledby="events-heading"
    >
      {/* AGGRESSIVE BACKGROUND GRID */}
      <div className="absolute inset-0 circuit-pattern opacity-30 pointer-events-none" />
      
      {/* Diagonal stripes */}
      <div className="absolute inset-0 stripe-pattern pointer-events-none" />

      {/* Floating accent numbers */}
      <div className="absolute top-20 right-10 text-[20rem] font-heading font-black text-eterna-lime/[0.03] leading-none pointer-events-none select-none">
        02
      </div>

      {/* Corner brutalist accents */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-4 border-t-4 border-eterna-neon opacity-30" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-4 border-b-4 border-eterna-neon-pink opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          label="Battle Zones"
          title="The Events"
          subtitle="Choose your arena. Prove your mettle. From code wars to design duels — glory awaits."
          accent="lime"
        />

        {/* Event count badge */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 border-2 border-eterna-lime/30 bg-eterna-lime/5">
            <span className="text-4xl font-heading font-black text-eterna-lime">{eventsData.length}</span>
            <span className="text-xs font-heading font-bold text-eterna-text-dim uppercase tracking-widest">Events<br/>Across Domains</span>
          </div>
        </motion.div>

        {/* ASYMMETRIC GRID - More visual interest */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {(eventsData as EventData[]).map((event, i) => (
            <div 
              key={event.id} 
              className="event-card-wrapper"
              style={{ 
                marginTop: i % 3 === 1 ? '2rem' : i % 3 === 2 ? '4rem' : '0',
              }}
            >
              <EventCard
                event={event}
                index={i}
                onSelect={setSelectedEvent}
              />
            </div>
          ))}
        </div>

        {/* VIEW ALL CTA */}
        <motion.div 
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            className="group relative px-10 py-5 font-heading font-black text-sm tracking-widest uppercase border-4 border-eterna-lime text-eterna-lime overflow-hidden"
            whileHover={{ x: 4, y: 4 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-3 group-hover:text-eterna-deep transition-colors">
              View All Events
              <motion.span 
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
            <motion.div
              className="absolute inset-0 bg-eterna-lime"
              initial={{ y: "100%" }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
}
