# ETERNA — Design Notes

## Philosophy
ETERNA embodies **timeless innovation**: the belief that the most powerful technology
grows from the roots of nature and culture, not in opposition to them.

---

## Color Tokens

| Token             | Hex       | Usage                                |
|-------------------|-----------|--------------------------------------|
| `deep`            | `#0a1a14` | Page background, darkest surface     |
| `forest`          | `#0d2818` | Secondary background, gradient base  |
| `teal`            | `#0a2a2a` | Accent background                    |
| `midnight`        | `#0b1426` | Deep accent for contrast             |
| `surface`         | `#0f2920` | Card/glass background base           |
| `surface-light`   | `#153a2c` | Elevated surface, dividers           |
| `cyan`            | `#00e5c8` | Primary accent — energy, CTA, glow   |
| `cyan-soft`       | `#00c9b0` | Softer cyan for gradients            |
| `emerald`         | `#34d399` | Secondary accent — growth, nature    |
| `gold`            | `#d4a853` | Tertiary accent — culture, heritage  |
| `gold-soft`       | `#c4983f` | Softer gold for gradients            |
| `glow`            | `#00ffcc` | Maximum brightness glow              |
| `muted`           | `#8ba89e` | Tertiary text, tags                  |
| `text`            | `#e4efe9` | Primary text color                   |
| `text-dim`        | `#9bb5ab` | Secondary text color                 |

### Glow Shadows
- Cyan glow: `0 0 40px rgba(0, 229, 200, 0.3)`
- Emerald glow: `0 0 40px rgba(52, 211, 153, 0.3)`
- Gold glow: `0 0 40px rgba(212, 168, 83, 0.3)`

---

## Typography Scale

| Token          | Size (clamp)                  | Weight    | Usage              |
|----------------|-------------------------------|-----------|---------------------|
| `display-xl`   | `clamp(3.5rem, 8vw, 8rem)`   | Bold      | Hero title          |
| `display`      | `clamp(2.5rem, 5vw, 5rem)`   | Bold      | Section headings    |
| `heading`      | `clamp(1.75rem, 3vw, 3rem)`  | Bold      | Sub-headings        |
| `subheading`   | `clamp(1.25rem, 2vw, 1.75rem)` | Light   | Taglines, subtitles |

### Font Families
- **Headings**: Space Grotesk — geometric, confident, tech-forward
- **Body**: Inter — clean, readable, modern

---

## Motion Principles

### Hierarchy of Motion
1. **WebGL Hero** — Cinematic, scroll-driven. The most immersive layer.
2. **GSAP ScrollTrigger** — Section entrances, parallax, scroll-linked reveals.
3. **Framer Motion** — Micro-interactions: hovers, taps, layout transitions.
4. **CSS Animations** — Ambient: glowing dots, pulsing accents, shimmer.

### Timing Guidelines
- **Entrance animations**: 0.6–1.2s, `power3.out` easing
- **Micro-interactions**: 0.2–0.4s, spring physics (`stiffness: 400, damping: 25`)
- **Scroll-scrubbed**: Linear mapping, no duration (driven by scroll position)
- **Ambient loops**: 3–6s, `ease-in-out`, infinite

### Reduced Motion
All motion respects `prefers-reduced-motion: reduce`:
- WebGL scene is hidden (static gradient fallback)
- CSS animations are disabled
- GSAP/Framer animations fall back to instant state
- Lenis smooth scroll is bypassed

---

## Symbolism Mapping

| Visual Element             | Symbolic Meaning                                    |
|---------------------------|------------------------------------------------------|
| Tree of Life (WebGL hero) | Central metaphor: roots = culture, branches = tech   |
| Roots → Circuits          | Technology growing from tradition & nature            |
| Energy particles rising   | Innovation flowing from foundation to future          |
| Bioluminescent glow       | Natural light, life energy, sustainability            |
| Glassmorphism panels      | Transparency, openness, depth of thought              |
| Scroll-driven activation  | Journey from calm origins to vibrant innovation       |
| Gold accents              | Cultural richness, heritage, timeless value           |
| Cyan/emerald accents      | Technology, growth, clean energy                      |

### Scroll Narrative (Hero)
```
Progress 0%   → Calm tree, faint roots, subtle ambient energy
Progress 25%  → Roots illuminate, circuit patterns emerge
Progress 50%  → Trunk and mid-branches activate with energy
Progress 75%  → Full canopy glows, particles intensify
Progress 100% → System fully alive, seamless transition to content
```

---

## Glassmorphism Specification

```css
/* Standard glass */
background: rgba(15, 41, 32, 0.4);
backdrop-filter: blur(20px);
border: 1px solid rgba(0, 229, 200, 0.08);

/* Strong glass (navbar, modals) */
background: rgba(15, 41, 32, 0.65);
backdrop-filter: blur(30px);
border: 1px solid rgba(0, 229, 200, 0.12);
```

---

## Component Architecture

```
src/
├── app/
│   ├── layout.tsx          ← Root layout (fonts, metadata)
│   ├── page.tsx            ← Main page composition
│   └── globals.css         ← Design tokens, utilities
├── components/
│   ├── Hero/
│   │   ├── index.tsx       ← Scroll tracking wrapper
│   │   ├── TreeScene.tsx   ← Three.js WebGL scene
│   │   └── HeroContent.tsx ← Typography + CTAs
│   ├── Navbar/             ← Fixed navigation
│   ├── About/              ← Theme explanation
│   ├── Events/             ← Cards + Modal (data-driven)
│   ├── Domains/            ← Innovation focus areas
│   ├── Schedule/           ← Tabbed timeline
│   ├── Sponsors/           ← Logo grid
│   ├── Footer/             ← Links + social
│   └── ui/                 ← Shared primitives
├── data/
│   ├── events.json         ← Event content (editable)
│   └── schedule.json       ← Schedule content (editable)
├── hooks/
│   ├── useGsap.ts          ← GSAP + ScrollTrigger registration
│   ├── useReducedMotion.ts ← Accessibility media query
│   └── useSmoothScroll.ts  ← Lenis integration
└── lib/                    ← Shared utilities
```
