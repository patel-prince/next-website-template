export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceTile {
  id: string;
  title: string;
  description: string;
  href: string;
  tone: "light" | "medium" | "warm";
}

export interface ServiceOption {
  id: string;
  label: string;
}

export interface CareerRequirement {
  text: string;
}

export const SITE = {
  brandName: "Leak & Laugh",
  brandTagline: "PLUMBING • REMODELING",
  eyebrow: "COMMERCIAL & RESIDENTIAL",
  heroHeadline: "PLUMBING SERVICES",
  heroSubheadline:
    "We offer high quality plumbing services & products for all your residential and commercial needs — delivered with a smile and zero stress.",
  serviceAreaBanner: "SERVING METRO & SURROUNDING AREAS",
  phoneDisplay: "(555) 842-9310",
  phoneHref: "tel:+15558429310",
  faxDisplay: "(555) 842-9311",
  email: "hello@leakandlaugh.com",
  careersEmail: "careers@leakandlaugh.com",
  address: "418 Maplewood Ave, Suite 100",
  hours: "Monday – Friday: 7:00 AM – 4:00 PM",
  licenseNumber: "Licensed & Insured #LL-409281",
  copyrightYear: "2026",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "PLUMBING", href: "#services" },
  { label: "BATHROOM REMODELING", href: "#remodeling" },
  { label: "WATER TREATMENT", href: "#specialty" },
  { label: "WATER HEATERS", href: "#specialty" },
  { label: "EXCAVATION", href: "#services" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "/contact" },
];

export const HERO_SERVICE_TILES: ServiceTile[] = [
  {
    id: "plumbing",
    title: "PLUMBING",
    description:
      "Leak detection, pipe repairs, fixture swaps, and same-day emergency dispatch.",
    href: "/contact?service=plumbing",
    tone: "medium",
  },
  {
    id: "remodeling",
    title: "BATHROOM REMODELING",
    description:
      "Full tub-to-shower conversions, tile work, vanities, and custom fixture rough-ins.",
    href: "#remodeling",
    tone: "light",
  },
  {
    id: "excavation",
    title: "EXCAVATION",
    description:
      "Sewer line replacement, trenching, water main repairs, and site grading.",
    href: "/contact?service=excavation",
    tone: "warm",
  },
];

export const INTRO_SECTION = {
  heading: "PLUMBING COMPANY BUILT ON HONEST WORK",
  body: "Leak & Laugh is a fully licensed commercial & residential plumbing company serving homeowners and local businesses with prompt, reliable solutions. No matter how big or small the job, our crew brings top-grade tools, clear upfront pricing, and a friendly attitude so your plumbing and water systems run smoothly the first time.",
};

export const REMODELING_SECTION = {
  heading: "BATHROOM REMODELING",
  body: "Whether you are building a new home or refreshing a dated kitchen or bath, you want repairs and installations done right. With years of hands-on experience, our crew handles underground water and sewer rough-ins, tubs, showers, vanities, water heaters, and water treatment systems with clean craftsmanship and zero surprises.",
  ctaLabel: "REQUEST A REMODEL QUOTE",
  ctaHref: "/contact?service=remodeling",
};

export const CAREERS_SECTION = {
  heading: "NOW HIRING",
  intro:
    "Leak & Laugh is looking for a motivated, friendly Service Tech to join our growing crew. Candidates should have:",
  requirements: [
    "2+ years of residential or commercial plumbing experience",
    "Valid driver's license & clean driving record",
    "Willingness to work overtime when needed",
    "Availability for rotating on-call emergency shifts",
    "Working knowledge of water treatment & heaters",
  ],
  benefitsTitle: "Benefits Include:",
  benefits: [
    "Overtime Pay & Performance Bonuses",
    "Paid Vacation & Holidays",
    "Medical, Dental & Vision Insurance",
    "Company Uniforms & Tool Allowance",
    "Stocked Company Service Vehicle",
    "401(k) Retirement Plan",
  ],
};

export const CTA_BANNER = {
  lineOne: "Contact Leak & Laugh for repairs and installation today!",
  lineTwo:
    "We look forward to hearing from you and working with you on your next project.",
  buttonLabel: "CONTACT US",
  buttonHref: "/contact",
};

export const SERVICE_OPTIONS: ServiceOption[] = [
  { id: "plumbing", label: "General Plumbing & Leak Repair" },
  { id: "remodeling", label: "Bathroom Remodeling" },
  { id: "water-treatment", label: "Water Treatment & Filtration" },
  { id: "water-heaters", label: "Water Heaters & Tankless" },
  { id: "excavation", label: "Excavation & Sewer Lines" },
];

export const FOOTER_LINKS = [
  { label: "PRIVACY POLICY", href: "/privacy" },
  { label: "CONTACT US", href: "/contact" },
  { label: "SITE MAP", href: "/sitemap.xml" },
];

export interface ReviewItem {
  name: string;
  neighborhood: string;
  service: string;
  quote: string;
}

export interface SpecialtyTab {
  id: "water-treatment" | "water-heaters";
  label: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const TRUST_BADGES = [
  "Licensed & Insured",
  "Upfront Flat-Rate Pricing",
  "Same-Day Dispatch",
  "5-Year Workmanship Warranty",
];

export const REVIEWS: ReviewItem[] = [
  {
    name: "Hannah M.",
    neighborhood: "Oakwood District",
    service: "Bathroom Remodel",
    quote:
      "Leak & Laugh turned our 1990s hall bath into a bright walk-in shower in four days. Zero mess, clear pricing, and genuinely friendly crew.",
  },
  {
    name: "David & Priya K.",
    neighborhood: "Maplewood Heights",
    service: "Tankless Water Heater",
    quote:
      "Our old tank failed on a Tuesday morning and they had a high-efficiency tankless unit running by 4 PM the same day.",
  },
  {
    name: "Marco R.",
    neighborhood: "Downtown Bistro",
    service: "Commercial Plumbing",
    quote:
      "Fast grease-trap & supply-line repair before dinner service. Honest diagnostics without upselling things we did not need.",
  },
];

export const SPECIALTY_TABS: SpecialtyTab[] = [
  {
    id: "water-treatment",
    label: "WATER TREATMENT",
    title: "Whole-Home Filtration & Water Softeners",
    summary:
      "Protect your pipes, fixtures, and appliances from hard-water scale, chlorine taste, and sediment with custom-sized filtration.",
    highlights: [
      "Whole-house carbon & sediment filtration systems",
      "High-efficiency salt & salt-free water softeners",
      "Under-sink reverse osmosis drinking water taps",
      "Complimentary in-home water hardness & TDS testing",
    ],
  },
  {
    id: "water-heaters",
    label: "WATER HEATERS",
    title: "Tankless & High-Recovery Water Heaters",
    summary:
      "Never run out of hot water mid-shower. We service, flush, and install gas, electric, heat-pump, and tankless systems.",
    highlights: [
      "Same-day tank replacement & haul-away of old units",
      "Endless hot-water tankless conversions & descaling",
      "Expansion tank, recirculation pump & pan upgrades",
      "Up to 12-year manufacturer warranty options",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do you charge extra for after-hours or emergency estimates?",
    answer:
      "We provide upfront flat-rate pricing before any wrench turns. Standard weekday estimates are free, and emergency dispatch fees are always disclosed upfront.",
  },
  {
    question: "How long does a typical bathroom plumbing remodel take?",
    answer:
      "Most tub-to-shower conversions and fixture rough-ins wrap up in 2 to 5 business days depending on tile and custom glass lead times.",
  },
  {
    question: "Do you handle both commercial buildings and residential homes?",
    answer:
      "Yes — our licensed crew services single-family homes, multi-unit properties, restaurants, and local commercial storefronts.",
  },
  {
    question: "What areas do you cover for excavation and sewer line work?",
    answer:
      "We cover the entire metro area and surrounding suburbs for water main replacements, trenching, and sewer lateral repairs.",
  },
];

export const ESTIMATE_RANGES: Record<
  string,
  { standard: string; emergency: string; timeline: string }
> = {
  plumbing: {
    standard: "$145 – $380",
    emergency: "$225 – $490",
    timeline: "Same-day / 1–2 hrs",
  },
  remodeling: {
    standard: "$2,800 – $8,500",
    emergency: "$3,200 – $9,000",
    timeline: "2–5 business days",
  },
  "water-treatment": {
    standard: "$950 – $2,600",
    emergency: "$1,150 – $2,900",
    timeline: "Half-day install",
  },
  "water-heaters": {
    standard: "$1,350 – $3,400",
    emergency: "$1,650 – $3,800",
    timeline: "Same-day install",
  },
  excavation: {
    standard: "$1,900 – $5,800",
    emergency: "$2,400 – $6,500",
    timeline: "1–2 days on site",
  },
};

export interface ServiceScopeDetail {
  id: string;
  title: string;
  turnaround: string;
  included: string[];
}

export const HERO_SERVICE_SCOPES: Record<string, ServiceScopeDetail> = {
  plumbing: {
    id: "plumbing",
    title: "General Plumbing & Emergency Repairs",
    turnaround: "Same-day dispatch (1–2 hrs typical)",
    included: [
      "Acoustic & pressure leak detection",
      "Copper, PEX & PVC pipe repair and repiping",
      "Faucet, toilet, garbage disposal & valve swaps",
      "Hydro-jetting & camera drain inspections",
    ],
  },
  remodeling: {
    id: "remodeling",
    title: "Full Bathroom Remodeling & Rough-Ins",
    turnaround: "2–5 business days",
    included: [
      "Tub-to-walk-in-shower conversions",
      "Underground drain & supply rough-in relocation",
      "Vanity, quartz top & custom fixture installation",
      "Waterproofing, tile prep & code-compliant venting",
    ],
  },
  excavation: {
    id: "excavation",
    title: "Excavation, Water Mains & Sewer Lines",
    turnaround: "1–2 days on site",
    included: [
      "Main water & sewer line trenching and replacement",
      "Trenchless pipe bursting where site allows",
      "Backflow preventer & curb-stop valve service",
      "Clean backfill & yard restoration after inspection",
    ],
  },
};

export const SERVICE_AREA_ZIPS = [
  { zip: "97201", area: "Downtown", eta: "35–50 min" },
  { zip: "97202", area: "Maplewood", eta: "40–55 min" },
  { zip: "97204", area: "Oakwood", eta: "35–50 min" },
  { zip: "97214", area: "Riverview", eta: "45–60 min" },
  { zip: "97225", area: "Cedar Hills", eta: "50–65 min" },
  { zip: "97229", area: "Westside", eta: "50–65 min" },
];

export const EMERGENCY_STEPS = [
  {
    step: "1",
    title: "Shut Off Your Main Valve",
    detail:
      "Turn the main water shutoff valve clockwise (usually near the meter, garage, or basement wall) until water stops.",
  },
  {
    step: "2",
    title: "Drain the Lowest Cold Tap",
    detail:
      "Open the lowest cold-water faucet in your home to relieve pipe pressure and keep water away from walls.",
  },
  {
    step: "3",
    title: "Call Dispatch for Priority Arrival",
    detail:
      "Tap Call Now below and tell us where the shutoff is located so our tech arrives ready to repair.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Upfront Flat-Rate Quote",
    description:
      "We inspect the issue, explain your options in plain English, and give a firm price before any work starts.",
  },
  {
    step: "02",
    title: "Same-Day Licensed Service",
    description:
      "Our stocked service trucks and licensed techs arrive on time to repair, replace, or remodel cleanly.",
  },
  {
    step: "03",
    title: "Spotless Clean-Up & 5-Year Warranty",
    description:
      "We wear boot covers, leave your space spotless, and back our workmanship with a 5-year warranty.",
  },
];

export const TRUSTED_BRANDS = [
  "KOHLER",
  "MOEN",
  "DELTA",
  "RHEEM",
  "RINNAI",
  "BRADFORD WHITE",
];
