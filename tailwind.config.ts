import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        eterna: {
          deep: "#050a08",
          forest: "#0a1810",
          teal: "#081a1a",
          midnight: "#080d18",
          surface: "#0c1f18",
          "surface-light": "#122a20",
          cyan: "#00ffe0",
          "cyan-soft": "#00d4b8",
          emerald: "#22ff88",
          gold: "#ffd43b",
          "gold-soft": "#f0c040",
          glow: "#00ffcc",
          muted: "#6b9080",
          text: "#eaf5f0",
          "text-dim": "#7da090",
          // GEN Z HYPERPOP NEON - CRANKED
          lime: "#d4ff00",
          "lime-dark": "#b8e600",
          neon: "#00ff41",
          "neon-pink": "#ff0066",
          "neon-purple": "#a855f7",
          "neon-blue": "#00d4ff",
          "neon-orange": "#ff5722",
          yellow: "#ffee00",
          acid: "#ccff00",
          "hot-pink": "#ff1493",
          "cyber-red": "#ff3366",
        },
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // BRUTALIST MASSIVE TYPOGRAPHY - EVEN BIGGER
        "display-brutal": ["clamp(6rem, 20vw, 18rem)", { lineHeight: "0.78", letterSpacing: "-0.08em", fontWeight: "900" }],
        "display-xl": ["clamp(4.5rem, 12vw, 10rem)", { lineHeight: "0.82", letterSpacing: "-0.06em", fontWeight: "900" }],
        "display": ["clamp(3rem, 7vw, 6rem)", { lineHeight: "0.85", letterSpacing: "-0.05em", fontWeight: "800" }],
        "heading": ["clamp(2rem, 4vw, 4rem)", { lineHeight: "0.9", letterSpacing: "-0.03em", fontWeight: "800" }],
        "subheading": ["clamp(1.25rem, 2.5vw, 2rem)", { lineHeight: "1.0", letterSpacing: "-0.02em", fontWeight: "700" }],
        "label": ["clamp(0.65rem, 1vw, 0.85rem)", { lineHeight: "1.2", letterSpacing: "0.3em", fontWeight: "700" }],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-eterna": "linear-gradient(135deg, #0a1a14 0%, #0d2818 40%, #0a2a2a 100%)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "float": "float 5s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "marquee": "scroll-left 25s linear infinite",
        "marquee-reverse": "scroll-right 25s linear infinite",
        "glitch": "glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite",
        "neon-pulse": "neon-pulse 1.5s ease-in-out infinite",
        "brutal-bounce": "brutal-bounce 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite",
        "scan": "scan 8s linear infinite",
        "flicker": "flicker 0.15s infinite",
        "chromatic-shift": "chromatic-shift 2s ease-in-out infinite",
        "rotate-slow": "rotate 20s linear infinite",
        "shake": "shake 0.5s cubic-bezier(.36,.07,.19,.97) infinite",
        "slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-in-right": "slide-in-right 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in": "scale-in 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "border-glow": "border-glow 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "scroll-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "scroll-right": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(0)" },
        },
        glitch: {
          "0%, 100%": { transform: "translate(0)" },
          "33%": { transform: "translate(-2px, 2px)" },
          "66%": { transform: "translate(2px, -2px)" },
        },
        "neon-pulse": {
          "0%, 100%": {
            textShadow: "0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor",
            opacity: "1",
          },
          "50%": {
            textShadow: "0 0 20px currentColor, 0 0 40px currentColor, 0 0 60px currentColor",
            opacity: "0.8",
          },
        },
        "brutal-bounce": {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-10px) scale(1.05)" },
        },
        "scan": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "flicker": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
          "75%": { opacity: "0.9" },
        },
        "chromatic-shift": {
          "0%, 100%": { filter: "none" },
          "33%": { filter: "drop-shadow(-2px 0 0 rgba(255,0,102,0.5)) drop-shadow(2px 0 0 rgba(0,255,224,0.5))" },
          "66%": { filter: "drop-shadow(2px 0 0 rgba(255,0,102,0.5)) drop-shadow(-2px 0 0 rgba(0,255,224,0.5))" },
        },
        "rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-2px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(2px)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "border-glow": {
          "0%, 100%": { boxShadow: "0 0 5px var(--color-lime), 0 0 10px var(--color-lime)" },
          "50%": { boxShadow: "0 0 20px var(--color-lime), 0 0 40px var(--color-lime)" },
        },
      },
      boxShadow: {
        "glow-sm": "0 0 20px rgba(0, 255, 224, 0.2)",
        "glow-md": "0 0 40px rgba(0, 255, 224, 0.3)",
        "glow-lg": "0 0 80px rgba(0, 255, 224, 0.35)",
        "glass": "0 8px 32px rgba(0, 0, 0, 0.4)",
        "lime-glow": "0 0 40px rgba(212, 255, 0, 0.4), 0 0 80px rgba(212, 255, 0, 0.2)",
        "lime-brutal": "8px 8px 0px #d4ff00",
        "cyan-brutal": "8px 8px 0px #00ffe0",
        "pink-brutal": "8px 8px 0px #ff0066",
        "neon-glow": "0 0 30px rgba(0, 255, 65, 0.5), 0 0 60px rgba(0, 255, 65, 0.25)",
        "brutal": "8px 8px 0px rgba(212, 255, 0, 0.6)",
        "brutal-lg": "12px 12px 0px rgba(212, 255, 0, 0.6)",
        "brutal-hover": "16px 16px 0px rgba(212, 255, 0, 0.7)",
        "inner-glow": "inset 0 0 30px rgba(212, 255, 0, 0.1)",
        "double": "4px 4px 0 #d4ff00, 8px 8px 0 #ff0066",
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
