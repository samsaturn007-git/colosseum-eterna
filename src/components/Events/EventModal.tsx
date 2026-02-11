"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { EventData } from "@/data/types";

interface EventModalProps {
  event: EventData | null;
  onClose: () => void;
}

export default function EventModal({ event, onClose }: EventModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (event) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [event, onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} details`}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-eterna-deep/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            className="relative glass-strong rounded-3xl p-8 md:p-10 max-w-lg w-full max-h-[85vh] overflow-y-auto"
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Top glow */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-eterna-cyan/40 to-transparent" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-eterna-surface-light/50 text-eterna-text-dim hover:text-eterna-text hover:bg-eterna-surface-light transition-colors"
              aria-label="Close modal"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Category */}
            <div className="mb-4">
              <span className="text-xs font-heading tracking-wider uppercase text-eterna-cyan px-3 py-1 rounded-full border border-eterna-cyan/30">
                {event.category}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-heading text-heading font-bold text-eterna-text mb-4">
              {event.title}
            </h3>

            {/* Description */}
            <p className="text-eterna-text-dim leading-relaxed mb-8">
              {event.description}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Date", value: event.date },
                { label: "Time", value: event.time },
                { label: "Venue", value: event.venue },
                { label: "Team Size", value: event.teamSize },
              ].map((detail) => (
                <div
                  key={detail.label}
                  className="bg-eterna-surface/50 rounded-xl p-4"
                >
                  <div className="text-[10px] text-eterna-muted uppercase tracking-wider mb-1">
                    {detail.label}
                  </div>
                  <div className="text-sm text-eterna-text font-medium">
                    {detail.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Prize */}
            <div className="flex items-center justify-between mb-8 p-4 rounded-xl bg-eterna-gold/5 border border-eterna-gold/10">
              <span className="text-sm text-eterna-text-dim">Prize Pool</span>
              <span className="font-heading text-xl font-bold text-eterna-gold">
                {event.prize === "Certification"
                  ? event.prize
                  : `₹${event.prize}`}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-eterna-muted px-3 py-1 rounded-full bg-eterna-surface-light/50"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <motion.button
              className="w-full py-4 rounded-full font-heading font-semibold text-sm tracking-wider uppercase bg-gradient-to-r from-eterna-cyan to-eterna-emerald text-eterna-deep"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Register for {event.title}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
