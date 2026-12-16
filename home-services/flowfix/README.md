# FLOWFIX — Next.js Plumbing & Water Systems Template

A clean, editorial **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** website template crafted for residential plumbers, 24/7 leak response teams, drain hydro-jetting, and water heater specialists.

## Design System

- **Geometry**: Clean editorial cards & buttons (`6px`–`8px` subtle radius)
- **Palette**: Deep Slate (`#0f172a`), Ocean Teal (`#0f766e`), Copper Accent (`#c2591b`) with full **Light & Dark mode** + **4 live color presets**
- **Typography**: `DM Sans` + `JetBrains Mono` via `next/font/google`

## Features

- **Interactive Leak & Pressure Diagnostic Hero**: Live pipe-pressure & water-system simulator (`Normal 55 PSI`, `Pressure Drop`, `Heater Fault`, `Drain Backup`) with instant urgency routing
- **6 Core Plumbing Services**: Emergency Leak Repair, Drain Hydro-Jetting, Tankless & Tank Water Heaters, Whole-Home Repiping, Sewer Camera Inspection, and Sump & Backflow Care
- **Instant Plumbing Cost Estimator**: Interactive scope selector (Issue, Home Size, Urgency) pre-filling `/contact`
- **4-Color Light & Dark Theme Switcher**: Switch live between **Ocean Teal**, **Copper**, **Cobalt**, and **Emerald** in both Light and Dark modes
- **Verified Reviews, ZIP Dispatch Checker, FAQ & Booking API (`/api/contact`)**: Zod validation, honeypot spam protection, per-IP rate limiting, `sitemap.xml`, `robots.txt`, `opengraph-image`, and `Plumber` JSON-LD

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Customization

Edit `src/data/site.ts` to update your plumbing company name, dispatch phone, service rates, ZIP coverage, reviews, and FAQs.

## Credits

- **Next.js & React** (MIT)
- **Tailwind CSS, Zod, Vitest, Prettier** (MIT)
- **React Icons (`react-icons/lu`)** (MIT / ISC)
- **DM Sans & JetBrains Mono** via Google Fonts (SIL OFL 1.1)
