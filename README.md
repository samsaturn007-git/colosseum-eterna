# COLOSSEUM — ETERNA

> Rooted in Nature. Powered by Technology.

A next-generation college tech fest website themed **ETERNA** — where culture, nature, and technology grow together into a sustainable, intelligent future.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit [http://localhost:3000](http://localhost:3000) after running `npm run dev`.

---

## Tech Stack

| Layer       | Technology                                  |
|-------------|---------------------------------------------|
| Framework   | Next.js 14 (App Router) + TypeScript        |
| Styling     | Tailwind CSS with custom design tokens      |
| Animation   | GSAP + ScrollTrigger (scroll-driven)        |
| WebGL       | Three.js (procedural Tree-of-Life scene)    |
| Interactions| Framer Motion (micro-interactions)          |
| Scroll      | Lenis (smooth scrolling)                    |

---

## Project Structure

```
src/
├── app/                   # Next.js App Router
│   ├── layout.tsx         # Root layout with fonts + metadata
│   ├── page.tsx           # Main page composition
│   └── globals.css        # Design tokens + global styles
├── components/            # React components by section
│   ├── Hero/              # WebGL scene + scroll narrative
│   ├── Navbar/            # Fixed navigation
│   ├── About/             # ETERNA philosophy
│   ├── Events/            # Event cards + detail modal
│   ├── Domains/           # Innovation focus areas
│   ├── Schedule/          # Tabbed timeline
│   ├── Sponsors/          # Sponsor logos
│   ├── Footer/            # Site footer
│   └── ui/                # Shared UI primitives
├── data/                  # Content (JSON)
│   ├── events.json        # Event data
│   └── schedule.json      # Schedule data
└── hooks/                 # Custom React hooks
    ├── useGsap.ts         # GSAP registration
    ├── useReducedMotion.ts # Accessibility
    └── useSmoothScroll.ts # Lenis integration
```

---

## Customization Guide

### Replacing Content

**Events**: Edit `src/data/events.json`. Each event has:
```json
{
  "id": "unique-id",
  "title": "Event Name",
  "category": "Hackathon",
  "description": "Full description...",
  "date": "March 15",
  "time": "9:00 AM - 6:00 PM",
  "venue": "Location",
  "teamSize": "2-4 members",
  "prize": "50,000",
  "tags": ["tag1", "tag2"]
}
```

**Schedule**: Edit `src/data/schedule.json`. Organized by day with events containing `time`, `title`, `venue`, and `type`.

**Sponsors**: Edit `src/components/Sponsors/index.tsx` — replace the `sponsors` object with real data and swap placeholder text for `<Image>` components.

### Replacing Assets

Place images in `public/assets/`:
- Event images: `public/assets/event-[id].jpg`
- Sponsor logos: `public/assets/sponsor-[name].svg`
- OpenGraph image: `public/og-image.jpg`

### Customizing Colors

All color tokens are defined in two places (keep them in sync):
1. `tailwind.config.ts` — Tailwind classes
2. `src/app/globals.css` — CSS custom properties

### Animation Customization Points

| What                        | Where                                          | How                              |
|-----------------------------|------------------------------------------------|----------------------------------|
| Hero scroll narrative speed | `src/components/Hero/index.tsx`                | Adjust `h-[300vh]` height        |
| Tree glow colors            | `src/components/Hero/TreeScene.tsx`            | `uColorBase`, `uColorGlow`       |
| Particle density            | `src/components/Hero/TreeScene.tsx`            | `count` in `createParticleSystem` |
| Section entrance timing     | Each section component                         | GSAP `.from()` duration/delay    |
| Smooth scroll feel          | `src/hooks/useSmoothScroll.ts`                 | Lenis `duration`, `easing`       |
| Hover interactions          | Component-level                                | Framer Motion `whileHover`       |

---

## Accessibility

- Full keyboard navigation
- ARIA labels on interactive elements
- `prefers-reduced-motion` respected throughout:
  - WebGL scene replaced with static gradient
  - All CSS/JS animations disabled
  - Smooth scroll bypassed
- High contrast text on all backgrounds
- Semantic HTML structure
- Focus-visible indicators

---

## Performance Notes

- WebGL (Three.js) is **lazy-loaded** via React `Suspense`
- Pixel ratio capped at 2x to prevent GPU overload
- Scroll progress uses GSAP's optimized `ScrollTrigger`
- Images should be served in modern formats (WebP/AVIF)
- Fonts use `display: swap` for fast text rendering
- Target: **60fps** on mid-range devices

---

## Design Reference

See [design-notes.md](./design-notes.md) for:
- Complete color token reference
- Typography scale
- Motion principles and timing
- Symbolism mapping
- Glassmorphism specifications
- Component architecture diagram
