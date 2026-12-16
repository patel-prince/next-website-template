export interface NavItem {
  label: string;
  href: string;
}

export interface CoreServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  turnaround: string;
  included: string[];
}

export interface ProcessNode {
  step: string;
  title: string;
  subtitle: string;
  position: "bottom" | "top";
}

export const SITE = {
  brandName: "EARTH ON TOP",
  brandTagline: "CARPENTRY • ROOFING • COPPERWORK",
  eyebrow: "TIMBER, ROOF & COPPER — UNDER ONE ROOF",
  heroHeadline: "Reliable Roofing Solutions",
  heroHeadlineItalic: "for generations",
  heroDescription:
    "Structural timber framing, architectural roofing, and custom copper metalwork crafted with precision, durability, and clean lines.",
  phoneDisplay: "+1 (555) 618-4920",
  phoneHref: "tel:+15556184920",
  email: "hello@earthontop.com",
  address: "540 Timberline Way, Suite 12",
  hours: "Mon – Sat: 7:00 AM – 5:30 PM",
  licenseNumber: "Licensed Master Builders #EOT-61204",
  copyrightYear: "2026",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Finishes", href: "/#finishes" },
  { label: "Contact", href: "/contact" },
];

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: "carpentry",
    title: "Timber & Carpentry",
    description:
      "Precision structural roof framing, rafters, exposed oak beams, and custom dormer joinery.",
    image: "/images/card-carpentry.svg",
    turnaround: "3–6 Days",
    included: [
      "Kiln-dried structural timber & engineered trusses",
      "Heavy-duty galvanized steel joinery plates",
      "Exposed porch rafters & pergola framing",
    ],
  },
  {
    id: "roofing",
    title: "Roofing",
    description:
      "Natural slate, clay tile, and standing-seam metal installations engineered for multi-decade defense.",
    image: "/images/card-roofing.svg",
    turnaround: "2–5 Days",
    included: [
      "Breathable underlayment & counter-battens",
      "Ventilated dry-ridge & hip systems",
      "15-year written workmanship warranty",
    ],
  },
  {
    id: "copperwork",
    title: "Copper & Sheet Metal",
    description:
      "Hand-soldered copper gutters, downspouts, chimney saddles, and custom standing-seam flashing.",
    image: "/images/card-copper.svg",
    turnaround: "1–3 Days",
    included: [
      "16-oz & 20-oz architectural copper fabrication",
      "Soldered expansion joints & valley aprons",
      "Custom chimney caps & dormer cladding",
    ],
  },
];

export const STATS = [
  { target: 25, suffix: "+", label: "Years Experience" },
  { target: 850, suffix: "+", label: "Completed Roofs" },
  { target: 42000, suffix: " m²", label: "Installed Roof Area" },
];

export const PROCESS_NODES: ProcessNode[] = [
  {
    step: "01",
    title: "Consultation",
    subtitle: "Goals, budget & architectural brief.",
    position: "bottom",
  },
  {
    step: "02",
    title: "Survey & Design",
    subtitle: "Laser measurements & timber/roof spec.",
    position: "top",
  },
  {
    step: "03",
    title: "Precision Build",
    subtitle: "Master carpentry, roofing & copperwork.",
    position: "bottom",
  },
  {
    step: "04",
    title: "Handover",
    subtitle: "Final inspection, clean-up & warranty.",
    position: "top",
  },
];

export const WHY_PILLARS = [
  {
    title: "Durable Solutions",
    detail: "Engineered for 50+ years of weather resistance.",
  },
  {
    title: "Master Craftsmen",
    detail: "In-house carpenters, roofers & coppersmiths.",
  },
  {
    title: "Modern Engineering",
    detail: "Laser-measured framing & breathable membranes.",
  },
  {
    title: "Timeless Curb Appeal",
    detail: "Warm timber, natural slate & patinated copper.",
  },
];

export const SERVICE_OPTIONS = [
  { id: "carpentry", label: "Timber & Roof Carpentry" },
  { id: "roofing", label: "Full Roofing Installation" },
  { id: "copperwork", label: "Copper Gutters & Sheet Metal" },
  { id: "survey", label: "On-Site Architectural Assessment" },
];

export const FINISH_SWATCHES = [
  {
    id: "natural-copper",
    name: "Natural Brushed Copper",
    category: "Gutters & Flashing",
    hex: "#B5733E",
    accentHex: "#D4955F",
    note: "Ages gracefully from warm penny-gold to deep statuary bronze.",
  },
  {
    id: "kiln-oak",
    name: "Kiln-Dried White Oak",
    category: "Exposed Rafters & Porches",
    hex: "#C79B67",
    accentHex: "#DFB889",
    note: "Structural grade-A timber sealed against UV and moisture.",
  },
  {
    id: "charcoal-slate",
    name: "Charcoal Riven Slate",
    category: "Pitched Roof Covering",
    hex: "#373D45",
    accentHex: "#4F5763",
    note: "Natural quarried stone with crisp shadow lines and 140 MPH rating.",
  },
  {
    id: "pre-weathered-zinc",
    name: "Pre-Weathered Zinc",
    category: "Standing Seam & Dormers",
    hex: "#5F6770",
    accentHex: "#7A848F",
    note: "Self-healing architectural metal for modern dormers and flat roofs.",
  },
  {
    id: "terracotta-clay",
    name: "Heritage Clay Tile",
    category: "Pitched Roof Covering",
    hex: "#A64E2E",
    accentHex: "#C46845",
    note: "Traditional kiln-fired clay with frost-proof interlocking channels.",
  },
  {
    id: "oxidized-bronze",
    name: "Statuary Bronze",
    category: "Custom Chimney & Aprons",
    hex: "#4D3B2F",
    accentHex: "#695242",
    note: "Pre-patinated dark copper finish for understated architectural contrast.",
  },
];

export const MATERIAL_TABLE = [
  {
    material: "Kiln-Dried White Oak",
    lifespan: "60+ Years",
    rating: "Structural Grade-A",
    warranty: "25-Yr Structural",
    bestFor: "Exposed rafters, porches & dormers",
  },
  {
    material: "Natural Riven Slate",
    lifespan: "75–100 Years",
    rating: "140 MPH • Fireproof",
    warranty: "50-Yr Quarry",
    bestFor: "Heritage pitched roofs & estates",
  },
  {
    material: "Clay Rosemary Tile",
    lifespan: "50–65 Years",
    rating: "130 MPH • Frost-Proof",
    warranty: "40-Yr Weather",
    bestFor: "Warm residential & coastal homes",
  },
  {
    material: "16-oz Architectural Copper",
    lifespan: "80+ Years",
    rating: "Soldered Seam • Zero Rust",
    warranty: "30-Yr Craft",
    bestFor: "Gutters, valleys & chimney aprons",
  },
];

export const CLIENT_REVIEWS = [
  {
    name: "Martin & Claire G.",
    location: "Timberline Ridge",
    service: "Timber Framing & Slate",
    quote:
      "EARTH ON TOP rebuilt our porch rafters in white oak and tied them into a new slate roof with hand-soldered copper gutters. Every joint is crisp.",
  },
  {
    name: "Hannah K.",
    location: "Harborview",
    service: "Copper Gutters & Flashing",
    quote:
      "Their coppersmiths fabricated custom valley aprons and downspouts on site. Zero leaks through two heavy winter storms.",
  },
  {
    name: "Daniel R.",
    location: "Oakridge",
    service: "Full Roof Replacement",
    quote:
      "Clear itemized quote, laser-measured framing, and spotless clean-up at the end of every day.",
  },
];

export const SERVICE_ZIPS = [
  { zip: "97201", area: "Timberline", eta: "Same-day assessment" },
  { zip: "97204", area: "Harborview", eta: "24-hr site visit" },
  { zip: "97214", area: "Oakridge", eta: "24-hr site visit" },
  { zip: "97225", area: "Westside", eta: "48-hr laser survey" },
];

export const FAQ_ITEMS = [
  {
    question: "Do you handle both timber carpentry and roof covering?",
    answer:
      "Yes — our in-house carpenters, roofers, and coppersmiths handle everything from structural rafters to slate/tile and copper drainage.",
  },
  {
    question: "What is included in your On-Site Assessment?",
    answer:
      "Laser roof measurement, timber moisture inspection, attic ventilation check, and a fixed itemized written proposal.",
  },
  {
    question: "How long does a typical roof & copperwork project take?",
    answer:
      "Most residential roofs take 2 to 5 days; custom timber framing and copperwork typically add 1 to 3 days.",
  },
];
