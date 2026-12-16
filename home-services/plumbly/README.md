# Plumbly — Warm Neighborhood Next.js Plumbing Template

A friendly, neighborhood-focused **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** website template for residential plumbers, water heater installers, and fixture repair specialists.

## Design System

- **Palette**: Warm Olive (`#425426`), Warm Sand (`#ede4d3` / `#f8f4ec`), and Crisp White (`#ffffff`) with **4 live color presets** (**Olive**, **Terracotta**, **Slate**, **Forest**) in both Light and Dark modes
- **Geometry**: Friendly rounded cards (`rounded-2xl`) and pill CTAs (`rounded-full`)
- **Typography**: `Barlow Condensed` (bold display uppercase headings), `Inter` (body), and `JetBrains Mono` via `next/font/google`

## Features

- **Olive Split Hero with Interactive Pills**: Clickable `LEAK`, `DRAIN`, and `REPAIR` floating badges that reveal live residential diagnostic tips
- **Floating 4-Icon Quick Service Bar**: `Leak Repair`, `Drain Cleaning`, `Water Heaters`, `Repiping`
- **Alternating Feature Showcase**: `Water Heater Installation` & `Bathroom Fixture Repair` rows
- **3-Step `HOW IT WORKS` Timeline**: `1 Request A Quote` -> `2 Schedule Service` -> `3 Get It Done`
- **Free Estimate Banner, Projects Before/After Slider, FAQ & Booking API (`/api/contact`)**: Zod validation, honeypot spam protection, per-IP rate limiting, `Plumber` JSON-LD, `sitemap.xml`, `robots.txt`, and dynamic `opengraph-image`

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Credits

- **Next.js & React** (MIT)
- **Tailwind CSS, Zod, Vitest, Prettier** (MIT)
- **React Icons (`react-icons/lu`)** (MIT / ISC)
- **Barlow Condensed, Inter & JetBrains Mono** via Google Fonts (SIL OFL 1.1)
