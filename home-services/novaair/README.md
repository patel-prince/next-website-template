# NOVAAIR — Sharp-Edge Next.js AC Service & HVAC Template

A crisp, **zero-border-radius** **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** template built for residential and commercial AC repair, installation, cleaning, and AMC maintenance teams.

## Design System

- **Geometry**: Strict `0px` border radius (`rounded-none`) across all cards, buttons, inputs, badges, and media frames
- **Palette**: Navy (`#083467`), Cobalt Blue (`#0b67c2`), Clean White (`#ffffff`) & Dark Slate (`#0a111c`) with full Light & Dark mode support
- **Typography**: `Plus Jakarta Sans` + `JetBrains Mono` via `next/font/google`

## Features

- **Two-Tier Header**: Navy utility bar (`24/7 Emergency AC Service`, city coverage, social links) + sticky main navbar with Light/Dark toggle and direct phone CTA
- **Split Full-Width Hero**: Bold service headline, dual CTAs, 3 trust badges, technician photography, and floating 24/7 Support card
- **4-Column Navy Service Strip**: `AC Installation`, `AC Repair`, `AC Cleaning`, `AC Maintenance`
- **5-Card AC Services Grid**: Detailed service cards with sharp icon badges and pricing/booking links
- **Why Choose Us + Live Inline Scheduler**: Checklist + technician portrait paired with a cobalt-blue quick-booking bar connected to `/api/contact`
- **Pricing, Gallery, FAQ & Full Booking Page**: Transparent service packages, before/after restoration gallery, FAQ accordion, `/contact`, `/privacy`, and `/terms`

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Customization & Demo Assets

- **Content & Copy**: Edit `src/data/site.ts` to update brand details, phone number, service cards, pricing, and FAQs.
- **Demo Photography**: `.jpg` files in `public/images/` are demo preview assets; replace them with your own licensed photography before launching a client site.

## Credits

- **Next.js & React** (MIT)
- **Tailwind CSS, Zod, Vitest, Prettier** (MIT)
- **React Icons (`react-icons/lu`)** (MIT / ISC)
- **Plus Jakarta Sans & JetBrains Mono** via Google Fonts (SIL OFL 1.1)
