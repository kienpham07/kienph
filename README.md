# Portfolio Website

A responsive multi-page developer portfolio built with React, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Features

- **Dual-state Header** — full-width top navigation bar that morphs into a centered frosted-glass pill when scrolling.
- **Interactive Hero** — animated diagonal canvas grid with hover glow, multilingual rotating greeting, macOS-style JSON terminal card with scramble-decrypt text reveal and copy-to-clipboard button.
- **Scroll-Linked Timeline** — vertical gradient progress rail drawing along sticky year headings.
- **Featured Projects Carousel** — horizontal snap carousel with sibling hover-blur focus, scroll buttons, bespoke SVG/CSS project artwork, and an accessible detail modal (`Escape` to close).
- **Velocity-Responsive Marquee** — opposite-direction monospace skill tickers sensitive to scroll speed.
- **Scroll-Illuminated Quote Stage** — sticky full-viewport band revealing each line as you scroll.
- **Dedicated Pages** — `/about`, `/projects` (with category filters), and `/contact` (copy-email, social profiles, validated form, and copy-URL share card).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize Your Details

Edit [`src/data/profile.ts`](src/data/profile.ts) — every personal field (name, initials, motto, greetings, bio, timeline, projects, skills, education, email, and social links) lives in that single file.

To update the browser tab title and favicon initials, edit [`index.html`](index.html).

## Deploy

The included [`vercel.json`](vercel.json) configures SPA rewrites so `/about`, `/projects`, and `/contact` work on direct reload when deployed to Vercel.
