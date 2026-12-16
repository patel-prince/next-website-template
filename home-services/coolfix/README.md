# COOLFIX — Next.js HVAC & AC Repair Template

A dark-industrial, high-contrast **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** template designed for residential AC repair, emergency HVAC dispatch, and commercial cooling contractors.

## Design System

- **Canvas**: `#141414` (Obsidian) & `#1c1c1c` / `#2f2f2f` (Charcoal Surfaces)
- **Accent**: `#d94e1a` (Ember Orange) & `#ff7b4b` (Warm Coral Glow)
- **Typography**: `Inter` + `JetBrains Mono` via `next/font/google`

## Features

- **Interactive Digital Inverter Hero**: Live AC LED readout (`24°C COOLING / AUTO / PM 2.5 GOOD`) with clickable diagnostic callout pins (_Front Panel Filter_, _Multi-Directional Discharge_, _Diagnostic Readout_) and response metrics (`94%`, `47 minutes`).
- **Bento Proof Strip (`01 - The Proof Strip`)**: `4.9 Rated`, `$20M Covered`, `960 Units Managed`, `85+ Service Partners`, and `Emergency Support`.
- **Interactive 4-Step Process Dial (`04 - Process`)**: Clickable `01`–`04` visit workflow selector.
- **Technician Carousel (`05 - Team Members`)**: Interactive technician spotlight with portrait `<Image />` slots (`public/images/tech-*.jpg`) and previous/next controls.
- **Instant Fault & Error-Code Lookup (`06 - Fault Lookup`)**: Interactive symptom & fault-code checker (`E1`, `E4`, `F0`, `Warm Air`, `Water Leak`) linking straight to `$99` diagnostic booking.
- **Transparent Pricing (`07 - Pricing`)**: `Diagnostic Visit` (`From $99`), `Standard AC Repair` (`From $189`, Most Booked), `Air Conditioning Installation` (`From $2,490`), plus Commercial Proposal card.
- **Hardened Booking API (`/api/contact`)**: Zod schema validation, honeypot spam field, per-IP rate limiting, and optional Webhook / Resend integration.
- **SEO & Accessibility**: `sitemap.xml`, `robots.txt`, dynamic `opengraph-image`, `HVACBusiness` JSON-LD, skip-to-content link, `:focus-visible` outlines, `error.tsx`, `loading.tsx`, `not-found.tsx`, `/privacy`, and `/terms`.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript check
- `npm run test` — Run Vitest API tests
- `npm run format:check` — Verify Prettier formatting

## Customization & Demo Assets

- **Business & Copy**: Edit `src/data/site.ts` to update brand name, phone, email, address, pricing tiers, fault codes, and team members.
- **Demo Photography**: The `.jpg` files in `public/images/` (`experience-*.jpg`, `tech-*.jpg`) are included for demo preview purposes only; replace them with your own licensed photography before launching a client site.

## Credits

- **Next.js & React** (MIT)
- **Tailwind CSS, Zod, Vitest, Prettier** (MIT)
- **React Icons (`react-icons/lu`)** (MIT / ISC)
- **Inter & JetBrains Mono Fonts** via Google Fonts (SIL OFL 1.1)
