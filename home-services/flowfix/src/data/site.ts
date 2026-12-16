export interface NavItem {
  label: string;
  href: string;
}

export interface PlumbingDiagnosticMode {
  id: "normal" | "leak" | "heater" | "drain";
  label: string;
  psi: number;
  status: string;
  severity: "Normal" | "Urgent" | "Moderate";
  finding: string;
  action: string;
  serviceId: string;
}

export interface PlumbingServiceItem {
  id: string;
  title: string;
  priceFrom: string;
  description: string;
  eta: string;
  icon: "droplets" | "waves" | "flame" | "wrench" | "search" | "shield";
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  location: string;
  service: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  name: "FLOWFIX",
  subtitle: "PLUMBING & WATER SYSTEMS",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3003",
  tagline:
    "24/7 licensed plumbing, acoustic leak detection, hydro-jetting, and tankless water heater care.",
  description:
    "FLOWFIX delivers rapid 24/7 emergency plumbing repair, leak detection, drain hydro-jetting, and water heater installation with upfront flat-rate pricing.",
  keywords: [
    "emergency plumber",
    "leak detection",
    "drain cleaning",
    "water heater repair",
    "whole home repiping",
  ],
  phone: "+1 (800) 555-0148",
  email: "dispatch@flowfix.example",
  address: "420 Harborview Blvd, Suite 210, Austin, TX",
  serviceHours: "24/7 Emergency Plumbing Dispatch",
  navItems: [
    { label: "Services", href: "/#services" },
    { label: "Diagnostics", href: "/#diagnostics" },
    { label: "Estimator", href: "/#estimator" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Book", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Licensed Master Plumbers • 45-Min Emergency ETA",
    title: "Precision Plumbing Built For Zero Surprises.",
    description:
      "From burst copper lines and stubborn main-line clogs to tankless water heater upgrades—upfront flat-rate quotes before we turn a wrench.",
    primaryCta: { label: "Book Plumber Now", href: "/contact" },
    secondaryCta: { label: "24/7 Emergency Line", href: "tel:+18005550148" },
    stats: [
      { value: "45 min", label: "Average metro emergency arrival" },
      { value: "4.9 / 5", label: "Rating across 840+ verified jobs" },
      { value: "5-Year", label: "Workmanship & repipe warranty" },
    ],
  },
  diagnosticModes: [
    {
      id: "normal",
      label: "Healthy 55 PSI",
      psi: 55,
      status: "BALANCED FLOW",
      severity: "Normal",
      finding:
        "Static main line pressure sits right inside the ideal 50–60 PSI residential band with zero meter creep.",
      action: "Annual valve & water heater flush keeps fixtures protected.",
      serviceId: "heater",
    },
    {
      id: "leak",
      label: "Hidden Leak",
      psi: 34,
      status: "PRESSURE DROP",
      severity: "Urgent",
      finding:
        "Sudden pressure loss or a spinning water meter with taps closed points to a pinhole copper or slab leak.",
      action:
        "Non-invasive acoustic & thermal leak pinpointing before drywall access.",
      serviceId: "leak",
    },
    {
      id: "heater",
      label: "No Hot Water",
      psi: 52,
      status: "HEATER FAULT",
      severity: "Moderate",
      finding:
        "Scale-fouled tankless heat exchanger, failed igniter, or tripped thermal cutoff limiting hot water recovery.",
      action:
        "Same-day burner, element & descaling service for gas/electric units.",
      serviceId: "heater",
    },
    {
      id: "drain",
      label: "Slow / Backed Drain",
      psi: 49,
      status: "MAIN LINE BLOCK",
      severity: "Urgent",
      finding:
        "Grease buildup or tree-root intrusion restricting the main sewer lateral and gurgling floor drains.",
      action:
        "HD fiber-optic sewer camera scan + 4,000 PSI hydro-jet clearing.",
      serviceId: "drain",
    },
  ] satisfies PlumbingDiagnosticMode[],
  servicesSection: {
    eyebrow: "WHAT WE FIX",
    title: "Complete Residential & Commercial Plumbing",
    items: [
      {
        id: "leak",
        title: "Acoustic Leak Detection & Repair",
        priceFrom: "From $89",
        eta: "45 min ETA",
        description:
          "Pinpoint slab, wall, and underground main-line leaks without unnecessary demolition.",
        icon: "droplets",
      },
      {
        id: "drain",
        title: "Hydro-Jetting & Drain Clearing",
        priceFrom: "From $129",
        eta: "Same-day",
        description:
          "Clear grease, scale, and root blockages from kitchen, bath, and main sewer lines.",
        icon: "waves",
      },
      {
        id: "heater",
        title: "Tankless & Tank Water Heaters",
        priceFrom: "From $149",
        eta: "Same-day",
        description:
          "Fast repair, descaling, anode replacement, and high-efficiency tankless installs.",
        icon: "flame",
      },
      {
        id: "repiping",
        title: "PEX & Copper Whole-Home Repiping",
        priceFrom: "Custom Quote",
        eta: "1–2 Days",
        description:
          "Replace aging galvanized or polybutylene pipes with clean, corrosion-proof PEX-A or Type-L copper.",
        icon: "wrench",
      },
      {
        id: "camera",
        title: "HD Sewer Camera Inspection",
        priceFrom: "From $119",
        eta: "60 min",
        description:
          "Recorded fiber-optic video inspection with exact depth & locator marking.",
        icon: "search",
      },
      {
        id: "sump",
        title: "Sump Pumps & Backflow Testing",
        priceFrom: "From $139",
        eta: "Scheduled",
        description:
          "Battery-backup sump pump installs and certified annual backflow preventer testing.",
        icon: "shield",
      },
    ] satisfies PlumbingServiceItem[],
  },
  pricingSection: {
    eyebrow: "UPFRONT FLAT RATES",
    title: "Transparent Plumbing Pricing",
    tiers: [
      {
        id: "leak",
        name: "Diagnostic & Leak Check",
        price: 89,
        unit: "flat visit",
        description:
          "Applied 100% toward any approved repair completed on the same visit.",
        features: [
          "Static & dynamic PSI pressure test",
          "Moisture & thermal scan",
          "Written flat-rate repair options",
          "Zero overtime surcharge 24/7",
        ],
        ctaLabel: "Book Leak Check",
      },
      {
        id: "drain",
        name: "Hydro-Jet Drain Rescue",
        price: 179,
        unit: "per line",
        popular: true,
        description:
          "Complete drain clearing plus fiber-optic camera verification.",
        features: [
          "Rooter or 4,000 PSI hydro-jetting",
          "Complimentary camera flow check",
          "Enzyme bio-treatment included",
          "1-year clog-free line guarantee",
        ],
        ctaLabel: "Book Drain Clearing",
      },
      {
        id: "heater",
        name: "Water Heater Tune & Flush",
        price: 149,
        unit: "per unit",
        description:
          "Extend tank or tankless lifespan and restore peak hot-water recovery.",
        features: [
          "Full tank flush or tankless descale",
          "T&P relief valve & anode check",
          "Expansion tank pressure calibration",
          "Gas/electrical safety verification",
        ],
        ctaLabel: "Book Heater Service",
      },
    ] satisfies PricingTier[],
  },
  reviewsSection: {
    eyebrow: "VERIFIED HOMEOWNERS",
    title: "Trusted Across 840+ Local Homes",
    items: [
      {
        quote:
          "A pipe burst under our kitchen island at 11 PM. FLOWFIX arrived in 38 minutes, shut down the zone cleanly, and replaced the manifold before 1 AM.",
        author: "Rachel T.",
        location: "Southpark · Emergency Leak",
        service: "38 min arrival",
      },
      {
        quote:
          "The sewer camera showed us the exact root intrusion on screen. Hydro-jetting cleared the line in under an hour with zero yard digging.",
        author: "Omar H.",
        location: "Cedar Hills · Main Drain",
        service: "Hydro-Jetting",
      },
      {
        quote:
          "Upgraded from a 12-year-old tank to a condensing tankless unit. Spotless copper soldering and the flat quote matched our final bill.",
        author: "Claire & Ben P.",
        location: "Northgate · Tankless Install",
        service: "Water Heater",
      },
    ] satisfies ReviewItem[],
  },
  faqs: [
    {
      question: "Do you charge extra for night or weekend emergency plumbing?",
      answer:
        "No hidden after-hours multipliers. We provide an upfront flat-rate quote before starting any work, 24/7.",
    },
    {
      question:
        "Can you locate a slab or behind-wall leak without breaking tiles?",
      answer:
        "Yes. We use acoustic listening gear, thermal imaging, and pressure isolation to pinpoint leaks before making a minimal access cut.",
    },
    {
      question: "What warranty covers FLOWFIX repairs and repiping?",
      answer:
        "Standard repairs carry a 1-year workmanship warranty, and whole-home PEX/copper repipes are backed by a 5-year workmanship warranty.",
    },
    {
      question: "Are your plumbers licensed and insured?",
      answer:
        "Every FLOWFIX technician is a background-checked, state-licensed plumber covered by $5M commercial & residential liability insurance.",
    },
  ] satisfies FaqItem[],
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you request plumbing service, we collect your name, phone number, email (optional), ZIP code, and issue details strictly to dispatch a licensed plumber and confirm your visit.",
      },
      {
        heading: "How We Use Your Data",
        body: "Your contact details are used solely for appointment updates, digital invoices, and warranty coverage. We never sell customer data.",
      },
    ],
    termsSections: [
      {
        heading: "Upfront Flat-Rate Estimates",
        body: "Listed starting prices cover standard diagnostic and maintenance scopes. Any additional parts or complex access work are quoted in writing for your approval first.",
      },
      {
        heading: "Workmanship Warranty",
        body: "Completed plumbing repairs carry a 1-year workmanship guarantee (5 years on whole-home repipes).",
      },
    ],
  },
};
