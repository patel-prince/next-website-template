export interface NavItem {
  label: string;
  href: string;
}

export interface QuickHighlight {
  id: string;
  title: string;
  description: string;
  icon: "wrench" | "settings" | "sparkles" | "clipboard";
}

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  priceFrom: string;
  icon: "wrench" | "settings" | "grid" | "shield" | "zap";
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ReviewItem {
  quote: string;
  author: string;
  location: string;
  service: string;
}

export const siteConfig = {
  name: "NOVAAIR",
  subtitle: "AC SERVICE",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3002",
  tagline:
    "Fast. Reliable. Affordable AC repair, installation, and maintenance.",
  description:
    "NOVAAIR provides 24/7 emergency AC repair, installation, deep cleaning, gas refilling, and AMC maintenance with certified technicians.",
  keywords: [
    "AC repair",
    "AC service",
    "AC installation",
    "AC gas filling",
    "HVAC maintenance",
  ],
  phone: "+1 (800) 555-0194",
  email: "service@novaair.example",
  cityBadge: "Serving in Your City",
  serviceHours: "24/7 Emergency AC Service",
  navItems: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#why-us" },
    { label: "Services", href: "/#services" },
    { label: "Prices", href: "/#prices" },
    { label: "Why Us", href: "/#why-us" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "Fast. Reliable. Affordable.",
    headlineLead: "AC REPAIR & SERVICE",
    headlineAccent: "YOU CAN TRUST",
    description:
      "We provide professional AC repair, installation, and maintenance services for all types and brands. 100% customer satisfaction guaranteed.",
    primaryCta: { label: "BOOK APPOINTMENT", href: "/contact" },
    secondaryCta: { label: "CALL NOW", href: "tel:+18005550194" },
    imageSrc: "/images/hero-tech.jpg",
    imageAlt: "NOVAAIR certified technician servicing a wall-mounted split AC",
    badges: [
      { label: "Experienced Technicians", icon: "user" as const },
      { label: "100% Service Guarantee", icon: "shield" as const },
      { label: "24/7 Emergency Support", icon: "clock" as const },
    ],
    supportCard: {
      title: "Need Immediate Help?",
      highlight: "24/7 SUPPORT",
      subtitle: "We are always ready to help you!",
    },
  },
  quickHighlights: [
    {
      id: "install",
      title: "AC INSTALLATION",
      description: "Professional installation for all types of AC.",
      icon: "wrench",
    },
    {
      id: "repair",
      title: "AC REPAIR",
      description: "Fast & reliable repair service at your door.",
      icon: "settings",
    },
    {
      id: "cleaning",
      title: "AC CLEANING",
      description: "Deep cleaning for better cooling & air quality.",
      icon: "sparkles",
    },
    {
      id: "maintenance",
      title: "AC MAINTENANCE",
      description: "AMC plans to keep your AC in top condition.",
      icon: "clipboard",
    },
  ] satisfies QuickHighlight[],
  servicesSection: {
    eyebrow: "WHAT WE OFFER",
    title: "OUR AC SERVICES",
    ctaLabel: "VIEW ALL SERVICES",
    ctaHref: "/contact",
    items: [
      {
        id: "install",
        title: "AC Installation",
        description: "Expert installation for all types and brands.",
        imageSrc: "/images/service-install.jpg",
        imageAlt: "Technician installing a split air conditioner unit",
        priceFrom: "From $149",
        icon: "wrench",
      },
      {
        id: "repair",
        title: "AC Repair",
        description: "We fix all AC issues quickly and efficiently.",
        imageSrc: "/images/service-repair.jpg",
        imageAlt: "Technician diagnosing and repairing an indoor AC unit",
        priceFrom: "From $69",
        icon: "settings",
      },
      {
        id: "cleaning",
        title: "AC Cleaning",
        description: "Remove dust & bacteria for fresh and cool air.",
        imageSrc: "/images/service-cleaning.jpg",
        imageAlt: "Technician deep cleaning AC air filters and evaporator fins",
        priceFrom: "From $79",
        icon: "grid",
      },
      {
        id: "maintenance",
        title: "AC Maintenance",
        description: "Regular maintenance increases AC life.",
        imageSrc: "/images/service-maintenance.jpg",
        imageAlt: "Technicians inspecting an outdoor condenser system",
        priceFrom: "From $99",
        icon: "shield",
      },
      {
        id: "gas",
        title: "Gas Filling",
        description: "Gas top-up for better cooling performance.",
        imageSrc: "/images/service-gas.jpg",
        imageAlt: "Clean split AC unit blowing crisp cool air after gas top-up",
        priceFrom: "From $89",
        icon: "zap",
      },
    ] satisfies ServiceCardItem[],
  },
  whyChooseUs: {
    title: "WHY CHOOSE US?",
    imageSrc: "/images/why-tech.jpg",
    imageAlt: "Smiling NOVAAIR technician ready for service call",
    points: [
      "Skilled & Certified Technicians",
      "Affordable Pricing",
      "Quick Response",
      "100% Satisfaction Guarantee",
      "Use of Genuine Spare Parts",
    ],
    quickSchedule: {
      title: "SCHEDULE YOUR SERVICE TODAY!",
      subtitle: "Book an appointment online and get instant confirmation.",
      trustPoints: [
        "No Hidden Charges",
        "On-Time Service",
        "Trusted by 1000+ Customers",
      ],
    },
  },
  brandsStrip: {
    label: "WE SERVICE ALL MAJOR BRANDS",
    brands: [
      "AEROCOOL",
      "FROSTLINE",
      "THERMOMAX",
      "VENTOPRO",
      "POLARIX",
      "KLIMATECH",
      "CRYOAIR",
      "NORDICCLIMA",
    ],
  },
  gallerySection: {
    eyebrow: "BEFORE & AFTER",
    title: "PROVEN RESTORATION RESULTS",
    description:
      "Drag the divider to compare a dust-clogged evaporator coil before service against a freshly sanitized NOVAAIR restoration.",
    beforeImage: "/images/before-coil.jpg",
    beforeAlt: "Dirty AC evaporator coil clogged with dust before cleaning",
    afterImage: "/images/after-coil.jpg",
    afterAlt: "Clean sanitized AC evaporator coil after NOVAAIR service",
  },
  reviewsSection: {
    eyebrow: "VERIFIED REVIEWS",
    title: "TRUSTED BY 1,000+ HOMEOWNERS",
    items: [
      {
        quote:
          "Same-day arrival within 50 minutes when our bedroom split AC stopped cooling. Technician diagnosed the capacitor, showed the reading, and fixed it cleanly.",
        author: "Hannah M.",
        location: "Oakridge · Split AC Repair",
        service: "AC Repair",
      },
      {
        quote:
          "Booked the Deep Foam Clean + Gas Check for two units. Zero mess, crisp airflow, and our energy bill dropped noticeably the very next month.",
        author: "David R.",
        location: "Westside · 2 Units",
        service: "Deep Clean",
      },
      {
        quote:
          "The AMC plan has paid for itself twice over. Scheduled spring and summer tune-ups happen on time with zero hidden callout fees.",
        author: "Nadia K.",
        location: "Northview · Annual AMC",
        service: "AMC Plan",
      },
    ] satisfies ReviewItem[],
  },
  pricingSection: {
    eyebrow: "TRANSPARENT RATES",
    title: "SERVICE PACKAGES & AMC PLANS",
    plans: [
      {
        id: "diagnostic",
        name: "Inspection & Tune-Up",
        price: 69,
        unit: "per visit",
        description:
          "Complete electrical, airflow, and refrigerant pressure checkup.",
        features: [
          "21-point system diagnostic",
          "Thermostat & sensor calibration",
          "Drain line flush & leak check",
          "Written repair estimate upfront",
        ],
        ctaLabel: "BOOK INSPECTION",
      },
      {
        id: "cleaning",
        name: "Deep Foam Clean + Gas Check",
        price: 119,
        unit: "per unit",
        popular: true,
        description:
          "Our #1 booked service for peak cooling and allergen removal.",
        features: [
          "High-pressure coil & blower wash",
          "Antibacterial fin sanitization",
          "Refrigerant pressure & top-up check",
          "60-day cooling performance warranty",
        ],
        ctaLabel: "BOOK DEEP CLEAN",
      },
      {
        id: "amc",
        name: "Annual Maintenance (AMC)",
        price: 249,
        unit: "per year",
        description:
          "Year-round protection with priority 24/7 emergency dispatch.",
        features: [
          "3 scheduled seasonal services",
          "Priority emergency callouts",
          "Zero inspection fee on repairs",
          "15% discount on genuine spare parts",
        ],
        ctaLabel: "GET AMC PLAN",
      },
    ] satisfies PricingPlan[],
  },
  faqs: [
    {
      question: "How quickly can a NOVAAIR technician arrive?",
      answer:
        "For emergency cooling breakdowns, we dispatch the nearest certified technician for same-day service—often within 60 minutes in metro areas.",
    },
    {
      question: "Do you service all split, window, and inverter AC brands?",
      answer:
        "Yes. Our technicians carry universal diagnostic gauges, inverter PCB testers, and genuine spare parts for all major residential and commercial AC systems.",
    },
    {
      question: "Are there any hidden callout or weekend surcharges?",
      answer:
        "Never. You receive a clear, itemized quote before any repair or gas top-up begins.",
    },
    {
      question: "What warranty do you provide on repairs and gas filling?",
      answer:
        "All completed repairs and leak-tested gas refills include a 90-day workmanship warranty.",
    },
  ] satisfies FaqItem[],
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you book an AC appointment, we collect your name, phone number, email (if provided), preferred date, and service notes solely to schedule and confirm your technician visit.",
      },
      {
        heading: "How We Protect Your Data",
        body: "Your contact details are used strictly for appointment coordination, warranty records, and customer support. We never sell or rent customer information.",
      },
    ],
    termsSections: [
      {
        heading: "Quotes & Service Approval",
        body: "Displayed starting prices cover standard inspection and cleaning scopes. Any replacement parts or refrigerant top-ups are quoted clearly for your approval prior to work.",
      },
      {
        heading: "Service Warranty",
        body: "Completed repairs carry a 90-day workmanship guarantee against the same reported issue.",
      },
    ],
  },
};
