# Dwi Nafis Mahardika — Developer Portfolio

Interactive developer portfolio for **Dwi Nafis Mahardika** — Software Engineer specializing in **Mobile (Flutter)**, **Full-Stack Web**, **Desktop (Electron)**, and **Applied AI & Computer Vision**.

**Live Site:** [bydika.sbs](https://bydika.sbs) · **LinkedIn:** [dwi-nafis-mahardika](https://www.linkedin.com/in/dwi-nafis-mahardika/)

---

## Key Features

- **Interactive Motion & Micro-Interactions:** Wave glyph hover effects, GPU-accelerated transitions, and a responsive Experience Roadmap with a dynamic SVG Bezier path scrubbed via GSAP ScrollTrigger.
- **Canvas Crowd Simulation:** Dual-layer HTML5 Canvas pedestrian sprite loop around a central portrait, featuring a Pause/Resume toggle and `IntersectionObserver` auto-throttling for smooth performance.
- **Interactive Project Showcase & Ask AI:** Expandable project case studies (`<details>`) and built-in Ask AI Q&A presets highlighting engineering work and outcomes.
- **Bilingual (ID / EN):** Instant language switching between Indonesian and English with `localStorage` persistence.
- **Theme Switcher:** Light and Dark mode powered by CSS variable tokens and `localStorage` persistence.
- **Quick Contact:** One-click email copy, instant email draft generator, and WhatsApp direct chat.

## Tech Stack

- **Core:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS, CSS Custom Properties
- **Animation:** GSAP (`@gsap/react`, ScrollTrigger)
- **Icons:** Lucide React
- **Deployment:** Vercel (`vercel.json` SPA routing)

## Getting Started

```bash
npm install
npm run dev
```

### Environment Variables

Create a `.env` file in the project root to configure contact and social links:

```env
VITE_EMAIL=your@email.com
VITE_WHATSAPP_NUMBER=628xxxxxxxxxx
VITE_WHATSAPP_URL=https://wa.me/628xxxxxxxxxx
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-profile/
VITE_GITHUB_URL=https://github.com/your-username
```

### Production Build

```bash
npm run build
```

The production bundle is output to `dist/`.

---

## Inspiration

Visual direction and interactive layout inspired by [Aswin Panengal](https://www.aswinpanengal.me/).
