# BLUETAP — Editorial Dark & Gold Next.js Plumbing Template

A high-contrast, editorial **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** template built for residential & commercial plumbing teams, hot water specialists, and 24/7 emergency leak response.

## Design System

- **Palette**: Deep Obsidian (`#0b0a09`), Warm Gold (`#d4a359`), and Editorial Cream (`#f4f1ea`) contrast bands, plus **4 live color presets** (**Gold**, **BlueTap**, **Copper**, **Emerald**) in both Dark and Light modes
- **Typography**: `Playfair Display` (editorial serif headings), `Inter` (UI sans), and `JetBrains Mono` via `next/font/google`

## Features

- **Dark Editorial Hero**: Two-tone display headline (`PLUMBING SOLUTIONS. PRECISION RESULTS.`), dual CTAs (`CALL NOW` / `BOOK A PLUMBER`), 4-pillar trust bar, and interactive pipework pressure visual
- **Warm Cream Contrast Services Band**: 5 dark service cards (`General Plumbing`, `Hot Water Systems`, `Blocked Drains`, `Bathroom Renovations`, `Roofing & Guttering`)
- **Interactive Service Area Map & Fast Quote Box**: Clickable regional pins showing local arrival ETAs alongside a quick-quote dispatch card
- **Trust Strip, Why Choose Us & FAQ**: 5-star review highlight, licensing/insurance badges, 4-pillar Why Choose BLUETAP grid, and FAQ accordion
- **Full Booking Page & API (`/contact`, `/api/contact`)**: Zod validation, honeypot spam protection, per-IP rate limiting, `Plumber` JSON-LD, `sitemap.xml`, `robots.txt`, and dynamic `opengraph-image`

## 5-Minute Rebrand Checklist

1. **Brand, Phone & License (`src/data/site.ts`)**: Update `name`, `subtitle`, `phone`, `email`, `licenseNumber`, and `serviceHours`.
2. **Suburbs & Map Pins (`src/data/site.ts`)**: Edit `serviceArea.suburbs` and `serviceArea.mapZones` (`x`/`y` percentages on the interactive map).
3. **Services, Pricing & Reviews (`src/data/site.ts` + `PricingEstimatorSection.tsx`)**: Customize service copy, flat rates, and customer testimonials.
4. **Logo & Colors (`src/components/Icons.tsx` + `src/app/globals.css`)**: Swap `BlueTapLogoMark` or default `:root` palette tokens.
5. **Booking Delivery (`.env.local`)**: Set `NEXT_PUBLIC_SITE_URL` and connect your webhook/email provider in `src/app/api/contact/route.ts`.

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
- **Playfair Display, Inter & JetBrains Mono** via Google Fonts (SIL OFL 1.1)
