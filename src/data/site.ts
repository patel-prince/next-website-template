export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitCard {
  title: string;
  description: string;
  variant: "emerald" | "teal" | "mint";
  icon: "air" | "check" | "shield";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: "shield" | "droplets" | "fan" | "thermometer";
}

export interface PackageTier {
  id: string;
  name: string;
  price: number;
  unit: string;
  description: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface TrustBadge {
  title: string;
  subtitle: string;
  icon: "complete" | "safe" | "staff";
}

export interface TestimonialItem {
  quote: string;
  author: string;
  neighborhood: string;
  service: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const siteConfig = {
  name: "EcoBreeze",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  topBadge: "Eco-Friendly Service",
  tagline: "Eco-friendly AC cleaning for healthier indoor air.",
  description:
    "EcoBreeze provides professional, non-toxic air conditioner cleaning and maintenance for homes and offices.",
  keywords: [
    "AC cleaning",
    "eco-friendly air conditioner service",
    "split AC hydro wash",
    "indoor air quality",
    "HVAC hygiene",
  ],
  email: "hello@ecobreeze.example",
  phone: "+1 (555) 284-9100",
  address: "420 Greenleaf Avenue, Suite 210, Austin, TX",
  serviceHours: "Mon – Sat: 8:00 AM – 7:00 PM",
  headerCta: {
    label: "Service Booking",
    href: "/contact",
  },
  navItems: [
    { label: "About", href: "/about" },
    { label: "Health Benefits", href: "/#health-benefits" },
    { label: "Process", href: "/#process" },
    { label: "Packages", href: "/#packages" },
    { label: "FAQs", href: "/#faqs" },
    { label: "Book", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    badge: "Plant-Safe Hydro-Clean Technology",
    title: "Clean AC, Healthy Home",
    subtitle: "Professional AC cleaning for better air quality",
    ctaLabel: "Schedule Service",
    ctaHref: "/contact",
    secondaryLabel: "View Packages",
    secondaryHref: "/#packages",
    imageSrc: "/images/hero-ac-eco.jpg",
    imageAlt:
      "Sleek wall-mounted split air conditioner blowing clean cool air in a bright home",
    highlights: [
      "Non-Toxic & Pet Safe",
      "45-Min Mess-Free Visit",
      "60-Day Clean Air Guarantee",
    ],
  },
  metrics: [
    { value: "99.4%", label: "Dust & Allergen Removal" },
    { value: "Up to 25%", label: "Lower Cooling Energy Use" },
    { value: "0 Harsh", label: "Chemical Fumes or Residues" },
    { value: "4.9 / 5", label: "Average Homeowner Rating" },
  ],
  benefitsSection: {
    title: "Why Clean Your AC Regularly?",
    subtitle:
      "Targeted hydro-washing removes hidden buildup for fresher air, lower bills, and longer unit life.",
    eyebrow: "Eco-Friendly Process:",
    cards: [
      {
        title: "Better Air Quality",
        description:
          "Deep coil and filter sanitization removes trapped dust, pollen, and mold spores so your family breathes cleaner indoor air every day.",
        variant: "emerald",
        icon: "air",
      },
      {
        title: "Improved Efficiency",
        description:
          "Clearing buildup from evaporator fins and blower fans restores peak airflow, cuts energy waste, and cools rooms faster.",
        variant: "teal",
        icon: "check",
      },
      {
        title: "Reliable Service",
        description:
          "On-time certified technicians use biodegradable, non-toxic solutions and protective drop covers for a spotless visit.",
        variant: "mint",
        icon: "shield",
      },
    ] satisfies BenefitCard[],
  },
  spotlight: {
    badge: "Most Requested Visit",
    title: "Essential Clean",
    description:
      "Thorough split-unit servicing including anti-bacterial filter wash, evaporator coil rinse, drain line flush, and airflow calibration for fresher, healthier cooling.",
    checklist: [
      "Waterproof wall & floor containment setup",
      "Botanical non-toxic coil & filter wash",
      "Before & after vent temperature check",
    ],
    ctaLabel: "Complete Service",
    ctaHref: "/contact?package=essential",
    imageSrc: "/images/essential-clean.jpg",
    imageAlt:
      "Technician wearing blue gloves carefully cleaning an AC air filter",
  },
  processSection: {
    eyebrow: "4-Step Hydro-Wash",
    title: "How We Restore Fresh Air Without the Mess",
    subtitle:
      "Every visit follows a clean, documented checklist designed to protect your walls, floors, and indoor air.",
    steps: [
      {
        step: "01",
        title: "Inspect & Shield",
        description:
          "We test initial airflow, inspect coils for buildup, and fit a waterproof containment hood around your unit.",
        icon: "shield",
      },
      {
        step: "02",
        title: "Eco Solution Wash",
        description:
          "We wash mesh filters and mist evaporator fins with biodegradable, fragrance-free plant cleaners.",
        icon: "droplets",
      },
      {
        step: "03",
        title: "Blower & Coil Rinse",
        description:
          "Low-pressure hydro-jetting flushes hidden dust and biofilm from the blower wheel and cooling coils.",
        icon: "fan",
      },
      {
        step: "04",
        title: "Drain Flush & Test",
        description:
          "We clear the condensate drain line to stop leaks and verify cooler vent temperatures before wrap-up.",
        icon: "thermometer",
      },
    ] satisfies ProcessStep[],
  },
  packagesSection: {
    title: "Service Packages",
    subtitle:
      "Transparent flat-rate care tailored to single units, whole homes, or seasonal upkeep.",
    packages: [
      {
        id: "essential",
        name: "Essential Clean",
        price: 79,
        unit: "per unit",
        description:
          "Complete filter, coil, and drain-line refresh for split ACs.",
        ctaLabel: "Book Essential",
        features: [
          "Mesh filter & casing deep wash",
          "Eco-safe evaporator coil rinse",
          "Condensate drain line flush",
          "Airflow & temperature check",
        ],
      },
      {
        id: "deep-eco",
        name: "Deep Eco Sanitize",
        price: 119,
        unit: "per unit",
        popular: true,
        description:
          "Hydro-jet coil & blower wheel restoration with mold guard.",
        ctaLabel: "Book Deep Clean",
        features: [
          "Everything in Essential Clean",
          "Pressurized hydro-bag coil wash",
          "Blower fan & housing degreasing",
          "Botanical anti-microbial misting",
        ],
      },
      {
        id: "home-bundle",
        name: "Whole Home Bundle",
        price: 269,
        unit: "up to 3 units",
        description: "Full-home seasonal maintenance for multi-room comfort.",
        ctaLabel: "Book Home Bundle",
        features: [
          "Deep Eco Sanitize for 3 units",
          "Outdoor condenser coil wash",
          "Thermostat calibration check",
          "60-day clean-air guarantee",
        ],
      },
    ] satisfies PackageTier[],
  },
  includedHeader: "Included With All Packages:",
  trustBadges: [
    {
      title: "Complete Package",
      subtitle: "Multi-Point Check",
      icon: "complete",
    },
    {
      title: "Safe Cleaning",
      subtitle: "Eco-Friendly Formula",
      icon: "safe",
    },
    {
      title: "Trained Staff",
      subtitle: "Certified Pros",
      icon: "staff",
    },
  ] satisfies TrustBadge[],
  testimonials: [
    {
      quote:
        "Our bedroom mini-split had a musty smell every evening. After the Deep Eco Sanitize visit, the air smells crisp and cools the room in half the time.",
      author: "Clara Jenkins",
      neighborhood: "Oakridge",
      service: "Deep Eco Sanitize",
    },
    {
      quote:
        "Super clean process—they wrapped the wall with a waterproof catch bag so not a single drop touched our hardwood floor.",
      author: "Devon Patel",
      neighborhood: "Westlake",
      service: "Whole Home Bundle",
    },
    {
      quote:
        "No chemical perfume, punctual technician, and our vent airflow temperature dropped by 6 degrees right after the wash.",
      author: "Sofia Alvarez",
      neighborhood: "Mueller",
      service: "Essential Clean",
    },
  ] satisfies TestimonialItem[],
  faqs: [
    {
      question: "How often should I schedule professional AC cleaning?",
      answer:
        "Most homes benefit from a deep eco clean every 6 to 12 months—ideally before peak summer cooling season—or every 4 to 6 months if you have pets or allergies.",
    },
    {
      question: "Are your cleaning solutions safe for kids and pets?",
      answer:
        "Yes. We exclusively use biodegradable, plant-derived, low-VOC cleaning agents with zero harsh chlorine or synthetic fragrances.",
    },
    {
      question: "How long does an Essential Clean appointment take?",
      answer:
        "A single split-unit service takes about 45 to 60 minutes, including setup with protective waterproof covers and post-clean airflow testing.",
    },
    {
      question: "Will cleaning my AC help reduce electricity bills?",
      answer:
        "Yes. Removing dust buildup from coils and blower wheels improves heat transfer and airflow, helping your unit reach target temperatures with less runtime.",
    },
  ] satisfies FaqItem[],
  about: {
    title: "Cleaner air starts with how your cooling system is cared for.",
    subtitle:
      "EcoBreeze combines precision HVAC hygiene with gentle, biodegradable solutions to protect both your indoor air quality and your energy efficiency.",
    story: [
      "Conventional AC cleanings often rely on harsh chemical sprays or quick surface wipes that leave hidden mold and dust deep inside the blower wheel and drain pan.",
      "We built EcoBreeze around a thorough, mess-free hydro-wash process using plant-safe formulas, protective containment bags, and trained technicians who treat your home with care.",
    ],
    values: [
      {
        title: "Non-Toxic Formulas",
        description:
          "Biodegradable, allergen-safe solutions free of harsh fumes and irritating residues.",
      },
      {
        title: "Zero-Mess Containment",
        description:
          "Full waterproof wall guards and catch basins keep your walls and floors spotless.",
      },
      {
        title: "Verified Performance",
        description:
          "Every visit concludes with before-and-after airflow and vent temperature readings.",
      },
    ],
    team: [
      {
        name: "Maya Lin",
        role: "Founder & Operations Lead",
        bio: "12 years in residential HVAC hygiene and indoor air quality engineering.",
        initials: "ML",
      },
      {
        name: "Daniel Brooks",
        role: "Lead Field Technician",
        bio: "EPA-certified specialist in inverter split systems and eco hydro-washing.",
        initials: "DB",
      },
      {
        name: "Hannah Morales",
        role: "Customer Care Director",
        bio: "Ensures punctual scheduling, transparent pricing, and 100% visit satisfaction.",
        initials: "HM",
      },
    ] satisfies TeamMember[],
  },
  footer: {
    legalNote: "Licensed & Insured Indoor Air Care",
    ctaLabel: "Contact Us",
    ctaHref: "/contact",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  serviceAreas: {
    eyebrow: "Service Coverage",
    title: "Serving Greater Metro Neighborhoods",
    subtitle:
      "Same-week eco AC cleaning appointments across central and surrounding residential districts with zero travel surcharge.",
    availabilityNote: "Same-week slots open · Mon – Sat",
    zones: [
      { name: "Downtown & Central", zipCodes: "78701, 78702" },
      { name: "Westlake Hills", zipCodes: "78746, 78735" },
      { name: "Oakridge & North Loop", zipCodes: "78751, 78756" },
      { name: "Mueller & Eastside", zipCodes: "78723, 78722" },
      { name: "South Congress", zipCodes: "78704, 78745" },
      { name: "Domain & Arboretum", zipCodes: "78758, 78759" },
    ],
  },
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you request a service booking or contact us, we collect only the details needed to schedule and confirm your visit—such as your name, email address, phone number, AC unit details, and preferred appointment window.",
      },
      {
        heading: "How We Use Your Information",
        body: "Your information is used strictly to respond to service inquiries, coordinate technician dispatch, send appointment confirmations, and improve customer support. We never sell or rent personal information to third parties.",
      },
      {
        heading: "Data Retention & Contact",
        body: "You may request deletion or updates to your inquiry details at any time by emailing our support team directly.",
      },
    ],
    termsSections: [
      {
        heading: "Service Scope & Pricing",
        body: "Flat-rate package prices apply to standard residential split, window, and multi-split indoor units in accessible locations. Commercial or specialty systems may receive an upfront custom quote before any work begins.",
      },
      {
        heading: "Scheduling & Cancellations",
        body: "Appointments can be rescheduled or canceled at no charge up to 12 hours before your confirmed arrival window.",
      },
      {
        heading: "60-Day Clean Air Guarantee",
        body: "If you experience odor, drainage leaks, or airflow issues related to our cleaning within 60 days of your visit, we will return for a complimentary follow-up inspection and re-service.",
      },
    ],
  },
};
