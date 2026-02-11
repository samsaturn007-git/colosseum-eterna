"use client";

import { motion } from "framer-motion";
import MarqueeText from "@/components/ui/MarqueeText";

const socialLinks = [
  { name: "IG", fullName: "Instagram", href: "#", accent: "#ff0066" },
  { name: "X", fullName: "Twitter / X", href: "#", accent: "#00ffe0" },
  { name: "LI", fullName: "LinkedIn", href: "#", accent: "#3b82f6" },
  { name: "GH", fullName: "GitHub", href: "#", accent: "#d4ff00" },
];

export default function Footer() {
  return (
    <footer
      className="relative py-24 px-6 border-t-4 border-eterna-lime overflow-hidden"
      role="contentinfo"
    >
      {/* Circuit pattern background */}
      <div className="absolute inset-0 circuit-pattern opacity-10 pointer-events-none" />

      {/* Top marquee */}
      <div className="absolute top-0 left-0 w-full">
        <MarqueeText 
          text="COLOSSEUM・2025・ETERNA・TECH・FEST・" 
          className="text-eterna-lime" 
          size="sm" 
        />
      </div>

      <div className="relative max-w-7xl mx-auto pt-12">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          {/* BRUTALIST BRAND */}
          <div>
            <div className="mb-6">
              <motion.div 
                className="font-heading font-black uppercase tracking-tighter mb-2"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: "0.9" }}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-eterna-text">COLOS</span>
                <span className="text-eterna-lime drop-shadow-[0_0_30px_rgba(212,255,0,0.4)]">SEUM</span>
              </motion.div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-1 bg-eterna-lime" />
                <span className="text-[10px] font-heading font-black text-eterna-lime tracking-[0.3em] uppercase">
                  2025
                </span>
              </div>
            </div>
            <p className="text-sm text-eterna-text-dim leading-relaxed border-l-4 border-eterna-lime/30 pl-4">
              Rooted in Nature. Powered by Technology.
              <br />
              <span className="text-eterna-lime font-bold">A next-generation college tech fest.</span>
            </p>
          </div>

          {/* BRUTALIST LINKS */}
          <div>
            <h4 className="font-heading text-sm font-black text-eterna-text mb-6 tracking-[0.3em] uppercase flex items-center gap-3">
              <span className="w-3 h-3 bg-eterna-neon-pink" />
              Navigation
            </h4>
            <ul className="space-y-3">
              {["About", "Events", "Domains", "Schedule", "Sponsors"].map((link, i) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    className="group flex items-center gap-3 text-sm font-heading font-bold text-eterna-text-dim hover:text-eterna-lime transition-colors uppercase tracking-wider"
                    whileHover={{ x: 8 }}
                  >
                    <span className="text-[10px] text-eterna-lime/50 group-hover:text-eterna-lime">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {link}
                    <span className="w-0 h-0.5 bg-eterna-lime group-hover:w-8 transition-all" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* BRUTALIST CONTACT */}
          <div>
            <h4 className="font-heading text-sm font-black text-eterna-text mb-6 tracking-[0.3em] uppercase flex items-center gap-3">
              <span className="w-3 h-3 bg-eterna-cyan" />
              Connect
            </h4>
            <div className="bg-eterna-deep border-4 border-eterna-surface-light p-6 mb-6" style={{ boxShadow: "6px 6px 0 rgba(212,255,0,0.15)" }}>
              <p className="text-[10px] font-heading font-black text-eterna-text-dim uppercase tracking-widest mb-2">
                For queries & sponsorships
              </p>
              <a
                href="mailto:colosseum@college.edu"
                className="font-heading font-black text-eterna-lime text-lg uppercase tracking-wider hover:text-eterna-neon transition-colors"
              >
                colosseum@college.edu
              </a>
            </div>

            {/* BRUTALIST Social grid */}
            <div className="grid grid-cols-4 gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  className="aspect-square border-4 flex items-center justify-center font-heading font-black text-sm"
                  style={{ 
                    borderColor: social.accent,
                    color: social.accent,
                    boxShadow: `3px 3px 0 ${social.accent}40`,
                  }}
                  whileHover={{ 
                    x: -2, 
                    y: -2, 
                    boxShadow: `5px 5px 0 ${social.accent}`,
                    background: social.accent,
                    color: "#050a08",
                  }}
                  whileTap={{ x: 1, y: 1 }}
                  aria-label={social.fullName}
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* BRUTALIST Divider */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-1 bg-gradient-to-r from-eterna-lime via-eterna-cyan/30 to-transparent" />
          <div className="w-3 h-3 bg-eterna-lime" />
          <div className="flex-1 h-1 bg-gradient-to-l from-eterna-neon-pink via-eterna-cyan/30 to-transparent" />
        </div>

        {/* BRUTALIST Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-heading font-bold text-eterna-text-dim uppercase tracking-[0.2em]">
            &copy; 2025 COLOSSEUM. All Rights Reserved.
          </p>
          <p className="flex items-center gap-2 text-[10px] font-heading font-bold text-eterna-text-dim uppercase tracking-[0.2em]">
            Crafted with
            <motion.span 
              className="w-2 h-2 bg-eterna-lime"
              animate={{ 
                boxShadow: ["0 0 0px #d4ff00", "0 0 15px #d4ff00", "0 0 0px #d4ff00"],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            for ETERNA
          </p>
        </div>
      </div>
    </footer>
  );
}
