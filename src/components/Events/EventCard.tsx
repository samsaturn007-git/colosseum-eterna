"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { EventData } from "@/data/types";

interface EventCardProps {
  event: EventData;
  index: number;
  onSelect: (event: EventData) => void;
}

export default function EventCard({ event, index, onSelect }: EventCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (y - 0.5) * -10,
      y: (x - 0.5) * 10,
    });
    setGlowPos({ x: x * 100, y: y * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlowPos({ x: 50, y: 50 });
  };

  const categoryColors: Record<string, { text: string; border: string; bg: string }> = {
    Hackathon: { text: "text-eterna-lime", border: "border-eterna-lime/40", bg: "bg-eterna-lime/10" },
    Robotics: { text: "text-eterna-neon", border: "border-eterna-neon/40", bg: "bg-eterna-neon/10" },
    "AI/ML": { text: "text-eterna-neon-purple", border: "border-eterna-neon-purple/40", bg: "bg-eterna-neon-purple/10" },
    Design: { text: "text-eterna-neon-pink", border: "border-eterna-neon-pink/40", bg: "bg-eterna-neon-pink/10" },
    Cybersecurity: { text: "text-eterna-neon-orange", border: "border-eterna-neon-orange/40", bg: "bg-eterna-neon-orange/10" },
    Workshop: { text: "text-eterna-neon-blue", border: "border-eterna-neon-blue/40", bg: "bg-eterna-neon-blue/10" },
  };

  const colors = categoryColors[event.category] || categoryColors.Hackathon;

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 60, rotate: index % 2 === 0 ? -3 : 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(event)}
      whileHover={{ y: -8, x: index % 2 === 0 ? -3 : 3 }}
    >
      <div
        className={`relative bg-eterna-deep border-4 ${colors.border} p-6 h-full overflow-hidden transition-all duration-300 group-hover:${colors.border.replace('/40', '')}`}
        style={{
          transform: `rotateX(${tilt.x * 0.3}deg) rotateY(${tilt.y * 0.3}deg)`,
        }}
      >
        {/* Brutalist corner accent */}
        <div className={`absolute -top-2 -right-2 w-8 h-8 ${colors.bg} border-2 ${colors.border}`} />
        <div className={`absolute -bottom-2 -left-2 w-6 h-6 ${colors.bg} border-2 ${colors.border}`} />

        {/* Category badge - Brutalist */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`text-[10px] font-heading font-black tracking-[0.2em] uppercase px-3 py-1.5 border-2 ${colors.border} ${colors.text} ${colors.bg}`}
          >
            {event.category}
          </span>
          <span className="text-[10px] font-heading font-bold text-eterna-text-dim uppercase tracking-wider">{event.date}</span>
        </div>

        {/* Number indicator */}
        <div className={`absolute top-2 left-2 text-6xl font-heading font-black ${colors.text} opacity-5`}>
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* Title - Compressed brutalist */}
        <h3 className={`relative z-10 font-heading text-xl font-black uppercase text-eterna-text mb-3 group-hover:${colors.text} transition-colors tracking-tight`} style={{ lineHeight: '1.1' }}>
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-eterna-text-dim leading-relaxed mb-4 line-clamp-3">
          {event.description}
        </p>

        {/* Tags - Brutalist */}
        <div className="flex flex-wrap gap-2 mb-4">
          {event.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-heading font-bold text-eterna-text-dim px-2 py-1 border border-eterna-surface-light/50 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer - Bold separator */}
        <div className={`flex items-center justify-between pt-4 border-t-2 ${colors.border}`}>
          <div className="flex items-center gap-2 text-xs font-heading font-bold text-eterna-text-dim uppercase">
            <div className="w-4 h-4 border-2 border-eterna-text-dim/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-eterna-text-dim/60" />
            </div>
            <span>{event.teamSize}</span>
          </div>
          <div className={`text-sm font-heading font-black ${colors.text}`}>
            {event.prize === "Certification" ? event.prize : `₹${event.prize}`}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
