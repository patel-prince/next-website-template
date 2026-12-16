# EcoBreeze — Next.js Service Website Template

A commercial-ready, full-width home service website template built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Icons (`react-icons/lu`)**, and **Zod**.

Designed for residential AC cleaning, HVAC hygiene, and eco-friendly home service businesses.

## Features

- **Full-Width Responsive Layout**: Sticky two-tier header with morphing mobile navigation drawer, light & dark mode toggle (`ThemeToggle`), hero banner with curved wave transition, and dark charcoal footer.
- **High-Converting Sections**:
  - Colored benefit cards + impact metrics strip
  - Split _"Essential Clean"_ spotlight card
  - Interactive **Before / After** evaporator coil comparison slider (mouse, touch, and keyboard accessible)
  - **4-Step Hydro-Wash** process section
  - Flat-rate **Service Packages** + **Instant Quote Estimator** (`src/lib/quote.ts`) with URL pre-fill to `/contact`
  - **Service Area Coverage** ZIP grid, 5-star **Homeowner Reviews**, and smooth **FAQ** accordion
- **Production Booking Form & API**:
  - Client & server validation powered by **Zod** (`src/lib/booking.ts`)
  - Honeypot spam protection & per-IP rate limiting (`src/lib/rate-limit.ts`)
  - Optional webhook (`BOOKING_WEBHOOK_URL`) and Resend email (`RESEND_API_KEY`) delivery
- **SEO & Accessibility Ready**:
  - Dynamic `sitemap.xml`, `robots.txt`, `opengraph-image`, and `HVACBusiness` JSON-LD schema
  - Skip-to-content link, `focus-visible` outlines, `error.tsx`, `loading.tsx`, `not-found.tsx`, plus `/about`, `/contact`, `/privacy`, and `/terms`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Update `NEXT_PUBLIC_SITE_URL` to your production domain, and optionally configure `BOOKING_WEBHOOK_URL` or `RESEND_API_KEY`.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Customization

- **Brand, copy, packages, service areas, legal & team**: Edit [`src/data/site.ts`](src/data/site.ts).
- **Theme colors & typography**: Edit CSS variables in [`src/app/globals.css`](src/app/globals.css).
- **Images**: Replace assets in [`public/images/`](public/images/):
  - `hero-ac-eco.jpg` — Hero banner
  - `essential-clean.jpg` — Spotlight card photo
  - `before-coil.jpg` / `after-coil.jpg` — Before & after comparison slider

## Project Structure

```text
public/images/
├── after-coil.jpg
├── before-coil.jpg
├── essential-clean.jpg
└── hero-ac-eco.jpg
src/
├── app/
│   ├── about/page.tsx
│   ├── api/contact/route.ts
│   ├── contact/page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── opengraph-image.tsx
│   ├── page.tsx
│   ├── privacy/page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── terms/page.tsx
├── components/
│   ├── sections/
│   │   ├── BeforeAfterSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── PackagesSection.tsx
│   │   ├── ProcessSection.tsx
│   │   ├── QuoteEstimatorSection.tsx
│   │   ├── ServiceAreaSection.tsx
│   │   ├── SpotlightSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── TrustStripSection.tsx
│   ├── ContactForm.tsx
│   ├── Footer.tsx
│   ├── Icons.tsx
│   ├── Navbar.tsx
│   └── Reveal.tsx
├── data/
│   └── site.ts
└── lib/
    ├── booking.ts
    ├── quote.ts
    └── rate-limit.ts
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Serve production build
- `npm run lint` — Run ESLint
- `npm run typecheck` — Run TypeScript compiler check
- `npm run test` — Run Vitest unit & API tests
- `npm run format` — Format code with Prettier
- `npm run format:check` — Verify Prettier formatting

## Deployment

Deploy directly on Vercel, Netlify, or any Node.js host:

```bash
npm run build
npm run start
```

## Credits & Third-Party Assets

### Frameworks & Libraries

- **Next.js** — https://nextjs.org/ (MIT License)
- **React & React DOM** — https://react.dev/ (MIT License)
- **Tailwind CSS** — https://tailwindcss.com/ (MIT License)
- **Zod** — https://zod.dev/ (MIT License)
- **Vitest** — https://vitest.dev/ (MIT License)

### Fonts

- **Geist & Geist Mono** — Loaded via `next/font/google` (SIL Open Font License 1.1) — https://vercel.com/font

### Icons

- **React Icons** — https://react-icons.github.io/react-icons/ (MIT License)
- **Lucide Icons (`react-icons/lu`)** — https://lucide.dev/ (ISC License)

### Demo Images

> **Note for Marketplace Buyers:** Demo preview images are for showcase purposes only and are not included in the downloadable package (replace with your own licensed photos in `public/images/`).

- Hero AC Banner (`public/images/hero-ac-eco.jpg`) — _Add your Adobe Stock / Unsplash / Pexels URL here_
- Essential Clean Spotlight (`public/images/essential-clean.jpg`) — _Add your Adobe Stock / Unsplash / Pexels URL here_
- Before Cleaning Coil (`public/images/before-coil.jpg`) — _Add your Adobe Stock / Unsplash / Pexels URL here_
- After Cleaning Coil (`public/images/after-coil.jpg`) — _Add your Adobe Stock / Unsplash / Pexels URL here_
