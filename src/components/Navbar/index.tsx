"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "@/hooks/useGsap";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Domains", href: "#domains" },
  { label: "Schedule", href: "#schedule" },
  { label: "Sponsors", href: "#sponsors" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.8,
      delay: 1.5,
      ease: "power3.out",
    });
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-eterna-deep/98 backdrop-blur-2xl border-b-4 border-eterna-lime py-3 shadow-lime-glow"
          : "bg-transparent py-5"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo - HYPER BRUTALIST */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center gap-3 group"
          aria-label="COLOSSEUM — Back to top"
        >
          <motion.div
            className="relative w-12 h-12 bg-eterna-lime flex items-center justify-center border-4 border-eterna-lime group-hover:bg-transparent transition-all shadow-brutal"
            whileHover={{ rotate: 90, scale: 1.1, boxShadow: "0 0 0 #d4ff00" }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <div className="w-5 h-5 bg-eterna-deep group-hover:bg-eterna-lime transition-all rotate-45" />
          </motion.div>
          <span className="font-heading font-black text-2xl tracking-tighter uppercase hidden sm:block">
            <span className="text-eterna-text">COL</span>
            <span className="text-eterna-neon-pink">○</span>
            <span className="text-eterna-lime drop-shadow-[0_0_20px_rgba(212,255,0,0.6)]">SEUM</span>
          </span>
        </a>

        {/* Desktop Links - HYPER BRUTALIST */}
        <div className="hidden md:flex items-center gap-0" role="menubar">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative px-5 py-3 text-[11px] font-heading font-black tracking-[0.2em] text-eterna-text-dim hover:text-eterna-lime uppercase transition-all group border-l border-eterna-surface-light/30 first:border-l-0"
              role="menuitem"
              whileHover={{ y: -3, x: 2 }}
            >
              <span className="text-eterna-lime/30 mr-1 text-[9px]">0{i + 1}</span>
              {link.label}
              <motion.span 
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-eterna-lime opacity-0 group-hover:opacity-100"
                layoutId={`nav-dot-${link.href}`}
              />
            </motion.a>
          ))}
        </div>

        {/* CTA - HYPER BRUTALIST BUTTON */}
        <motion.a
          href="#events"
          onClick={(e) => handleNavClick(e, "#events")}
          className="hidden md:inline-flex px-8 py-4 text-[11px] font-heading font-black tracking-[0.2em] uppercase bg-eterna-lime text-eterna-deep border-4 border-eterna-lime shadow-brutal hover:shadow-none transition-all group overflow-hidden relative"
          whileHover={{ x: 4, y: 4 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            REGISTER
            <motion.span 
              className="inline-block"
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </span>
          <motion.div
            className="absolute inset-0 bg-eterna-neon"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>

        {/* Mobile Toggle - Brutalist */}
        <button
          className="md:hidden flex flex-col gap-2 p-2 relative w-10 h-10 border-2 border-eterna-lime/50 hover:border-eterna-lime transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <motion.span
            className="block w-5 h-[3px] bg-eterna-lime mx-auto"
            animate={mobileOpen ? { rotate: 45, y: 8, backgroundColor: "#d4ff00" } : { rotate: 0, y: 0 }}
          />
          <motion.span
            className="block w-5 h-[3px] bg-eterna-lime mx-auto"
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            className="block w-5 h-[3px] bg-eterna-lime mx-auto"
            animate={mobileOpen ? { rotate: -45, y: -8, backgroundColor: "#d4ff00" } : { rotate: 0, y: 0 }}
          />
        </button>
      </div>

      {/* Mobile Menu - Brutalist */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden fixed inset-0 top-[72px] bg-eterna-deep/98 backdrop-blur-2xl border-t-4 border-eterna-lime"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-2xl font-heading font-black tracking-wider text-eterna-text hover:text-eterna-lime uppercase transition-colors"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                >
                  <span className="text-eterna-lime/40 mr-2">0{i + 1}</span>
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#events"
                onClick={(e) => handleNavClick(e, "#events")}
                className="mt-6 px-10 py-4 text-sm font-heading font-black tracking-widest uppercase bg-eterna-lime text-eterna-deep border-4 border-eterna-lime hover:bg-transparent hover:text-eterna-lime transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.1 }}
                whileTap={{ scale: 0.95 }}
              >
                Register Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
