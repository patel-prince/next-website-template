export interface NavItem {
  label: string;
  href: string;
}

export interface HeroBadgeTip {
  id: "leak" | "drain" | "repair";
  label: string;
  tip: string;
}

export interface QuickServiceItem {
  id: string;
  label: string;
  icon: "droplets" | "waves" | "flame" | "wrench";
}

export interface FeatureRowItem {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  neighborhood: string;
  service: string;
}

export const siteConfig = {
  name: "PLUMBLY",
  subtitle: "HOME PLUMBING",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3005",
  tagline:
    "Friendly, reliable neighborhood plumbing for leaks, drains, water heaters, and bathroom fixtures.",
  description:
    "Plumbly delivers dependable residential plumbing, water heater installation, bathroom fixture repair, and drain cleaning with upfront quotes.",
  keywords: [
    "neighborhood plumber",
    "water heater installation",
    "bathroom fixture repair",
    "drain cleaning",
    "leak repair",
  ],
  phone: "+1 (800) 555-0172",
  email: "hello@plumbly.example",
  neighborhood: "Northside & Surrounding Homes",
  serviceHours: "Mon–Sun · Same-Day Residential Service",
  navItems: [
    { label: "HOME", href: "/" },
    { label: "SERVICES", href: "/#services" },
    { label: "PROJECTS", href: "/#projects" },
    { label: "ABOUT", href: "/#how-it-works" },
    { label: "CONTACT", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    headlineTop: "PLUMBING YOU",
    headlineAccent: "CAN COUNT ON",
    description:
      "Reliable plumbing services for homes in Northside and nearby neighborhoods.",
    primaryCta: { label: "GET A FREE QUOTE", href: "/contact" },
    secondaryCta: { label: "LEARN MORE", href: "/#services" },
    imageSrc: "/images/hero-kitchen.svg",
    imageAlt: "Warm illustrated under-sink kitchen plumbing setup",
    badges: [
      {
        id: "leak",
        label: "LEAK",
        tip: "Under-sink P-trap, supply valve, and hidden pinhole leak repair with clean pressure testing.",
      },
      {
        id: "drain",
        label: "DRAIN",
        tip: "Gentle, pipe-safe drain clearing for kitchen sinks, tubs, and main household lines.",
      },
      {
        id: "repair",
        label: "REPAIR",
        tip: "Same-day faucet, toilet, garbage disposal, and shutoff valve replacements.",
      },
    ] satisfies HeroBadgeTip[],
  },
  quickServices: [
    { id: "leak", label: "LEAK REPAIR", icon: "droplets" },
    { id: "drain", label: "DRAIN CLEANING", icon: "waves" },
    { id: "heater", label: "WATER HEATERS", icon: "flame" },
    { id: "repiping", label: "REPIPING", icon: "wrench" },
  ] satisfies QuickServiceItem[],
  featureRows: [
    {
      id: "heater",
      title: "WATER HEATER INSTALLATION",
      description:
        "Professional water heater installation for reliable hot water at home.",
      ctaLabel: "LEARN MORE",
      imageSrc: "/images/water-heater.svg",
      imageAlt: "Water heater tank and copper piping illustration",
      reverse: false,
    },
    {
      id: "fixture",
      title: "BATHROOM FIXTURE REPAIR",
      description:
        "Expert repair for faucets, toilets, and showers to keep everything working right.",
      ctaLabel: "LEARN MORE",
      imageSrc: "/images/bathroom-fixture.svg",
      imageAlt: "Bathroom sink faucet and mirror illustration",
      reverse: true,
    },
  ] satisfies FeatureRowItem[],
  howItWorks: {
    title: "HOW IT WORKS",
    steps: [
      {
        number: "1",
        title: "REQUEST A QUOTE",
        detail: "Tell us what needs fixing online or by phone.",
      },
      {
        number: "2",
        title: "SCHEDULE SERVICE",
        detail: "Pick a convenient arrival window that fits your day.",
      },
      {
        number: "3",
        title: "GET IT DONE",
        detail: "Clean, friendly repair backed by our neighborhood warranty.",
      },
    ] satisfies ProcessStep[],
  },
  estimateBanner: {
    title: "GET YOUR FREE ESTIMATE",
    ctaLabel: "GET A FREE QUOTE",
    ctaHref: "/contact",
  },
  reviewsSection: {
    eyebrow: "NEIGHBORHOOD REVIEWS",
    title: "LOVED BY LOCAL HOMEOWNERS",
    items: [
      {
        quote:
          "Fixed a slow kitchen drain and replaced our worn-out shutoff valve in under an hour. Super friendly, boot covers on, and spotless cleanup.",
        author: "Elena G.",
        neighborhood: "Maple Street · Northside",
        service: "Drain Cleaning",
      },
      {
        quote:
          "Our old water heater gave out on a Sunday morning. Plumbly had a new high-efficiency tank installed by mid-afternoon at the exact quoted price.",
        author: "Marcus & Lea D.",
        neighborhood: "Oakridge Ave · Residential",
        service: "Water Heater",
      },
      {
        quote:
          "Replaced two dripping bathroom faucets and a running toilet flapper quickly. Honest advice without trying to upsell things we didn't need.",
        author: "Toby W.",
        neighborhood: "Cedar Park · Fixture Repair",
        service: "Fixture Repair",
      },
    ] satisfies ReviewItem[],
  },
  faqs: [
    {
      question: "How do I get a free plumbing estimate?",
      answer:
        "Click Get A Free Quote or send us a quick note on the Contact page. We review your issue and share clear upfront pricing before scheduling.",
    },
    {
      question: "Do you handle both tank and tankless water heaters?",
      answer:
        "Yes! We install, flush, and repair standard gas/electric tank heaters as well as high-efficiency tankless units.",
    },
    {
      question: "Will your plumber wear boot covers and clean up afterward?",
      answer:
        "Always. Respecting your home is part of our neighborhood promise—we lay down drop cloths and leave every workspace spotless.",
    },
  ] satisfies FaqItem[],
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you request a free quote, we collect your name, phone number, email (optional), and plumbing details solely to schedule your visit.",
      },
      {
        heading: "How We Use Your Info",
        body: "We only use your details for appointment updates, quotes, and warranty support. We never sell or share homeowner data.",
      },
    ],
    termsSections: [
      {
        heading: "Upfront Estimates",
        body: "Every repair or installation quote is shared clearly for your approval before work begins.",
      },
      {
        heading: "Homeowner Warranty",
        body: "Completed residential repairs are covered by our 1-year workmanship warranty.",
      },
    ],
  },
};
