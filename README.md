# Portfolio: Dwi Nafis Mahardika (Aswin Panengal Clone)

High-performance, pixel-level clone of [aswinpanengal.me](https://www.aswinpanengal.me/) tailored for **Dwi Nafis Mahardika** (Software Engineer — Mobile, Frontend, Desktop, AI & Computer Vision).

## Key Highlights
- **Exact Visual & Animation Parity:**
  - Wave glyph micro-interaction text hover (`span.wave-glyph`).
  - Staggered desktop & mobile adaptive Experience Roadmap with dynamic SVG Bezier path (`journey-road-ink`) scrubbed via GSAP ScrollTrigger.
  - Interactive Project Accordions (`<details>`).
  - Dual-layer Canvas Pedestrian Crowd Loop (Church Street 105 pedestrians sprite animation around central stationary portrait) with Pause/Resume toggle & IntersectionObserver auto-throttle.
- **Bilingual (i18n):** Instant toggle between Indonesian (`id`) and English (`en`) with `localStorage` persistence.
- **Theme Switcher:** Light & Dark mode toggle with `localStorage` persistence and CSS variable tokens.
- **Optimized for Vercel:** Zero-jank 60–120 FPS animations, GPU-accelerated transforms, `100dvh` viewport handling, clean SPA routing (`vercel.json`).
- **Contact:** One-click copy email (`REDACTED@example.com`), instant email draft generator, and WhatsApp quick chat (`+62 000 0000 0000`).

## Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
Output directory: `dist/`
