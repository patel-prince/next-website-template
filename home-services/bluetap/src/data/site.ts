export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "droplets" | "flame" | "waves" | "bath" | "rain";
  imageSrc: string;
}

export interface MapZone {
  id: string;
  name: string;
  eta: string;
  x: number;
  y: number;
}

export interface WhyItem {
  title: string;
  description: string;
  icon: "clock" | "dollar" | "award" | "pin";
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * 5-Minute Rebrand Config:
 * Update business identity, phone, suburbs, services, and reviews below.
 */
export const siteConfig = {
  name: "BLUETAP",
  subtitle: "PLUMBING",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3004",
  tagline:
    "24/7 emergency plumbing, hot water systems, blocked drains, and bathroom renovations.",
  description:
    "BLUETAP provides 24/7 emergency plumbing, hot water repairs, blocked drain clearing, and bathroom renovations with upfront pricing and zero call-out fees.",
  keywords: [
    "emergency plumber",
    "hot water systems",
    "blocked drains",
    "bathroom renovations",
    "roofing and guttering",
  ],
  phone: "0412 579 872",
  email: "service@bluetap.example",
  licenseNumber: "Lic. No. 1234567",
  serviceHours: "24/7 Emergency Plumbing",
  navItems: [
    { label: "HOME", href: "/" },
    { label: "SERVICES", href: "/#services" },
    { label: "ABOUT US", href: "/#why-us" },
    { label: "OUR WORK", href: "/#service-area" },
    { label: "REVIEWS", href: "/#reviews" },
    { label: "FAQ", href: "/#faq" },
    { label: "CONTACT", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "FAST. RELIABLE. LOCAL.",
    headlineTop: "PLUMBING SOLUTIONS.",
    headlineAccent: "PRECISION RESULTS.",
    description:
      "24/7 emergency plumbing across Metro North, Westside, and surrounding suburbs.",
    primaryCta: { label: "CALL NOW", href: "tel:0412579872" },
    secondaryCta: { label: "BOOK A PLUMBER", href: "/contact" },
    pillars: [
      { label: "24/7 EMERGENCY", icon: "clock" as const },
      { label: "NO CALL OUT FEE", icon: "dollar" as const },
      { label: "LICENSED & INSURED", icon: "shield" as const },
      { label: "5 STAR RATED", icon: "star" as const },
    ],
  },
  servicesSection: {
    eyebrow: "OUR SERVICES",
    title: "Plumbing Done Right.",
    ctaLabel: "VIEW ALL SERVICES",
    ctaHref: "/contact",
    items: [
      {
        id: "general",
        title: "GENERAL PLUMBING",
        description: "From leaks to installs, we've got you covered.",
        icon: "droplets",
        imageSrc: "/images/svc-general.svg",
      },
      {
        id: "hot-water",
        title: "HOT WATER SYSTEMS",
        description: "Installation, repairs and replacements.",
        icon: "flame",
        imageSrc: "/images/svc-hotwater.svg",
      },
      {
        id: "drains",
        title: "BLOCKED DRAINS",
        description: "Fast, effective solutions to get things flowing.",
        icon: "waves",
        imageSrc: "/images/svc-drains.svg",
      },
      {
        id: "bathroom",
        title: "BATHROOM RENOVATIONS",
        description: "Modern, functional bathroom upgrades.",
        icon: "bath",
        imageSrc: "/images/svc-bath.svg",
      },
      {
        id: "roofing",
        title: "ROOFING & GUTTERING",
        description: "Protect your home from water damage.",
        icon: "rain",
        imageSrc: "/images/svc-roof.svg",
      },
    ] satisfies ServiceItem[],
  },
  serviceArea: {
    eyebrow: "PROUDLY SERVING",
    title: "Metro & Surrounding Areas",
    ctaLabel: "VIEW SERVICE AREA",
    suburbs: [
      "Oakridge",
      "Sorell",
      "Glenorchy",
      "Cambridge",
      "Kingston",
      "Bridgewater",
      "Brighton",
      "And More",
    ],
    mapZones: [
      { id: "glenorchy", name: "GLENORCHY", eta: "25 min ETA", x: 26, y: 24 },
      {
        id: "bridgewater",
        name: "BRIDGEWATER",
        eta: "35 min ETA",
        x: 56,
        y: 20,
      },
      { id: "central", name: "METRO CENTRAL", eta: "18 min ETA", x: 42, y: 44 },
      { id: "sorell", name: "SORELL", eta: "40 min ETA", x: 74, y: 54 },
      { id: "kingston", name: "KINGSTON", eta: "30 min ETA", x: 24, y: 68 },
      { id: "brighton", name: "BRIGHTON", eta: "42 min ETA", x: 58, y: 78 },
    ] satisfies MapZone[],
    quoteBox: {
      eyebrow: "GET A FAST QUOTE",
      title: "Need a Plumber? We're Ready To Help.",
      bullets: ["Quick response", "Upfront pricing", "Quality guaranteed"],
      ctaLabel: "REQUEST A QUOTE",
    },
  },
  reviewsBanner: {
    ratingLabel: "5 STAR RATED",
    ratingSub: "Based on 120+ reviews from happy customers.",
    reviews: [
      {
        quote:
          '"Came out fast, fixed the issue and left everything spotless. Highly recommend BLUETAP!"',
        author: "Sarah M.",
        suburb: "Glenorchy · General Plumbing",
      },
      {
        quote:
          '"Zero call-out fee and our hot water system was back up the same afternoon with a clear fixed quote."',
        author: "Daniel K.",
        suburb: "Kingston · Hot Water Systems",
      },
      {
        quote:
          '"Cleared a stubborn tree-root drain blockage in 45 minutes and showed us the HD camera scan."',
        author: "Priya S.",
        suburb: "Sorell · Blocked Drains",
      },
    ],
  },
  whyChoose: {
    title: "WHY CHOOSE BLUETAP?",
    items: [
      {
        title: "FAST RESPONSE",
        description: "We arrive on time, every time.",
        icon: "clock",
      },
      {
        title: "UPFRONT PRICING",
        description: "No surprises, just honest prices.",
        icon: "dollar",
      },
      {
        title: "QUALITY WORKMANSHIP",
        description: "Built to last, done right.",
        icon: "award",
      },
      {
        title: "LOCAL & TRUSTED",
        description: "Proudly supporting our local community.",
        icon: "pin",
      },
    ] satisfies WhyItem[],
    ctaBox: {
      title: "PLUMBING PROBLEMS? WE'LL SORT IT.",
      subtitle: "Call now for immediate assistance.",
    },
  },
  faqs: [
    {
      question: "Do you really have zero call-out fee?",
      answer:
        "Yes. During standard hours we assess your plumbing issue and give you an upfront fixed quote before any work starts.",
    },
    {
      question: "How fast can BLUETAP reach an emergency burst pipe?",
      answer:
        "Our local vans are stationed across Metro Central, Glenorchy, and Kingston, averaging 25–40 minute emergency arrival.",
    },
    {
      question: "Do you supply and install both gas and heat-pump hot water?",
      answer:
        "Yes. We repair, replace, and upgrade electric, gas instantaneous, and energy-efficient heat-pump hot water systems.",
    },
    {
      question: "Are all BLUETAP plumbers licensed and insured?",
      answer:
        "Every technician holds a current state plumbing license (Lic. No. 1234567) and full public liability coverage.",
    },
  ] satisfies FaqItem[],
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you request a quote or emergency plumber, we collect your name, phone number, email (optional), and job details solely to dispatch a technician.",
      },
      {
        heading: "How We Protect Your Data",
        body: "Your contact details are used strictly for appointment coordination and warranty records. We never sell or share customer information.",
      },
    ],
    termsSections: [
      {
        heading: "Upfront Fixed Quotes",
        body: "Every job is quoted clearly upfront for your approval before work proceeds.",
      },
      {
        heading: "Workmanship Guarantee",
        body: "All completed BLUETAP installations and repairs are backed by our workmanship guarantee.",
      },
    ],
  },
};
