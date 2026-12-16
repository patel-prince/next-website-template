export interface NavItem {
  label: string;
  href: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  location: string;
  category: "SHINGLE" | "METAL" | "COMMERCIAL" | "REPAIRS";
  spec: string;
  warranty: string;
  image: string;
}

export interface RoofingServiceDetail {
  id: string;
  title: string;
  summary: string;
  turnaround: string;
  windRating: string;
  features: string[];
}

export interface MaterialComparisonRow {
  material: string;
  lifespan: string;
  windRating: string;
  warranty: string;
  bestFor: string;
}

export const SITE = {
  brandName: "Clearhaven",
  brandTagline: "ROOFING & EXTERIORS",
  heroHeadline: "EXPERT ROOFING SERVICES",
  heroSubtitle: "Built to Last. Trusted for Generations.",
  heroDescription:
    "Precision-installed Class-4 impact shingles, standing-seam metal systems, commercial TPO membranes, and 24/7 storm restoration backed by a 50-year material warranty.",
  phoneDisplay: "(555) 914-7200",
  phoneHref: "tel:+15559147200",
  email: "estimates@clearhavenroofing.com",
  address: "820 Ridgecrest Parkway, Suite 210",
  hours: "Mon – Sat: 7:00 AM – 6:00 PM • 24/7 Storm Dispatch",
  licenseNumber: "Licensed, Bonded & Insured #CH-88412",
  copyrightYear: "2026",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_OPTIONS = [
  { id: "shingle", label: "Architectural Shingle Roof" },
  { id: "metal", label: "Standing Seam Metal Roof" },
  { id: "commercial", label: "Commercial TPO / Flat Roof" },
  { id: "repair", label: "Storm Damage & Leak Repair" },
  { id: "gutter", label: "Seamless Gutters & Skylights" },
];

export const GALLERY_CATEGORIES = [
  "ALL",
  "SHINGLE",
  "METAL",
  "COMMERCIAL",
  "REPAIRS",
] as const;

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: "proj-1",
    title: "Charcoal Craftsman Re-Roof",
    location: "Ridgecrest Hills",
    category: "SHINGLE",
    spec: "Class-4 Architectural • Charcoal",
    warranty: "50-Yr System",
    image: "/images/hero-roof.jpg",
  },
  {
    id: "proj-2",
    title: "Ridge-Cap & Valley Upgrade",
    location: "Oakwood Estates",
    category: "SHINGLE",
    spec: "Class-4 Impact Shingles",
    warranty: "130 MPH Wind",
    image: "/images/roof-shingle.jpg",
  },
  {
    id: "proj-3",
    title: "Matte-Black Standing Seam",
    location: "Cedar Ridge",
    category: "METAL",
    spec: "24-Gauge Concealed Clip",
    warranty: "50-Yr Finish",
    image: "/images/roof-metal.jpg",
  },
  {
    id: "proj-4",
    title: "Logistics Center TPO Membrane",
    location: "Westgate Park",
    category: "COMMERCIAL",
    spec: "60-Mil Heat-Welded TPO",
    warranty: "25-Yr NDL",
    image: "/images/roof-commercial.jpg",
  },
  {
    id: "proj-5",
    title: "Chimney Flashing & Storm Patch",
    location: "Mapleton",
    category: "REPAIRS",
    spec: "Copper Step-Flashing + Seal",
    warranty: "10-Yr Leak-Free",
    image: "/images/roof-repair.jpg",
  },
  {
    id: "proj-6",
    title: "Two-Story Hip Roof Replacement",
    location: "Briarwood",
    category: "SHINGLE",
    spec: "Ice & Water Shield + Ridge Vent",
    warranty: "50-Yr System",
    image: "/images/roof-shingle.jpg",
  },
  {
    id: "proj-7",
    title: "Modern Pavilion Metal System",
    location: "Lakeview Terrace",
    category: "METAL",
    spec: "24-Gauge Matte Slate Metal",
    warranty: "50-Yr Finish",
    image: "/images/roof-metal.jpg",
  },
  {
    id: "proj-8",
    title: "Retail Plaza Flat Roof Curb Seal",
    location: "Midtown Crossing",
    category: "COMMERCIAL",
    spec: "TPO + Insulated Tapered Polyiso",
    warranty: "25-Yr NDL",
    image: "/images/roof-commercial.jpg",
  },
];

export const ROOFING_SERVICES: RoofingServiceDetail[] = [
  {
    id: "shingle",
    title: "Architectural Shingles",
    summary:
      "High-definition laminated asphalt shingles engineered for hail resistance, algae protection, and crisp curb appeal.",
    turnaround: "1–2 Days",
    windRating: "130 MPH",
    features: [
      "Full tear-off & plywood deck inspection",
      "Synthetic underlayment + ice-and-water barrier",
      "Continuous ridge-vent attic airflow upgrade",
      "Magnetic nail sweep & spotless yard clean-up",
    ],
  },
  {
    id: "metal",
    title: "Standing Seam Metal",
    summary:
      "Concealed-fastener 24-gauge steel panels custom-rolled on site for decades of zero-maintenance weather defense.",
    turnaround: "2–4 Days",
    windRating: "150 MPH",
    features: [
      "Concealed expansion clips (no exposed screws)",
      "Fade-resistant Kynar 500 architectural finishes",
      "Cool-roof solar reflectivity lowers summer cooling",
      "Snow-guard & custom drip-edge fabrication",
    ],
  },
  {
    id: "commercial",
    title: "Commercial TPO & Flat",
    summary:
      "Energy-efficient single-ply TPO and EPDM systems for warehouses, offices, and retail centers with minimal disruption.",
    turnaround: "3–7 Days",
    windRating: "FM Approved",
    features: [
      "Hot-air robotic seam welding & probe testing",
      "Tapered insulation for positive ponding drainage",
      "HVAC curb, skylight & parapet wall flashing",
      "Preventative bi-annual maintenance plans",
    ],
  },
  {
    id: "repair",
    title: "Storm & Leak Restoration",
    summary:
      "Rapid emergency tarping, drone hail documentation, chimney flashing rebuilds, and direct insurance adjuster support.",
    turnaround: "Same Day",
    windRating: "24/7 Dispatch",
    features: [
      "High-res drone & thermal moisture inspection",
      "Emergency tarp & leak-stop stabilization",
      "Pipe boot, skylight & valley flashing rebuilds",
      "Xactimate photo reports for insurance claims",
    ],
  },
];

export const MATERIAL_COMPARISON: MaterialComparisonRow[] = [
  {
    material: "Architectural Shingle",
    lifespan: "30–35 Years",
    windRating: "130 MPH",
    warranty: "50-Yr Limited",
    bestFor: "Classic residential homes & fast turnaround",
  },
  {
    material: "Class-4 Impact Shingle",
    lifespan: "35–40 Years",
    windRating: "130 MPH + UL 2218",
    warranty: "50-Yr + Hail Discount",
    bestFor: "Hail-prone neighborhoods & insurance savings",
  },
  {
    material: "Standing Seam Metal",
    lifespan: "50–70 Years",
    windRating: "150 MPH",
    warranty: "50-Yr Finish + 15-Yr Labor",
    bestFor: "Modern architecture & lifetime durability",
  },
  {
    material: "Commercial 60-Mil TPO",
    lifespan: "25–30 Years",
    windRating: "FM 1-90 Uplift",
    warranty: "20–25 Yr NDL",
    bestFor: "Flat commercial roofs & energy reflectivity",
  },
];

export const STORM_CLAIM_STEPS = [
  {
    step: "01",
    title: "Free Drone & Deck Inspection",
    detail:
      "We capture time-stamped aerial & attic photos of hail strikes, creased shingles, and flashing wear — zero obligation.",
  },
  {
    step: "02",
    title: "Adjuster Meeting & Scope",
    detail:
      "Our storm specialist meets your insurance adjuster on site to ensure code-required items like drip edge and ice shield are covered.",
  },
  {
    step: "03",
    title: "1–2 Day Precision Install",
    detail:
      "We protect landscaping, strip old layers, inspect every decking sheet, and install your new roof to manufacturer spec.",
  },
  {
    step: "04",
    title: "Final Walkthrough & Warranty",
    detail:
      "Magnetic nail sweep, final photo audit, and registered manufacturer + Clearhaven workmanship warranty.",
  },
];

export const TRUSTED_BRANDS = [
  "CLASS-4 IMPACT SHINGLES",
  "24-GAUGE STANDING SEAM",
  "60-MIL TPO MEMBRANE",
  "ICE & WATER SHIELD",
  "CONTINUOUS RIDGE VENT",
  "COPPER FLASHING SYSTEMS",
];

export interface RoofColorOption {
  id: string;
  name: string;
  system: string;
  hex: string;
  accentHex: string;
  sri: string;
  pairing: string;
}

export const ROOF_COLORS: RoofColorOption[] = [
  {
    id: "charcoal-slate",
    name: "Charcoal Slate",
    system: "Architectural Shingle",
    hex: "#2B3038",
    accentHex: "#454D59",
    sri: "SRI 18 • High-Contrast Definition",
    pairing: "Craftsman, white siding, stone & brick exteriors",
  },
  {
    id: "weathered-bark",
    name: "Weathered Bark",
    system: "Class-4 Impact Shingle",
    hex: "#4B4138",
    accentHex: "#6A5D50",
    sri: "SRI 22 • Warm Earth Blend",
    pairing: "Warm stucco, cedar trim & traditional homes",
  },
  {
    id: "matte-obsidian",
    name: "Matte Obsidian",
    system: "24-Gauge Standing Seam Metal",
    hex: "#191D23",
    accentHex: "#313844",
    sri: "SRI 29 • Low-Glare Matte Finish",
    pairing: "Modern farmhouse, board-and-batten & black windows",
  },
  {
    id: "burnished-bronze",
    name: "Burnished Bronze",
    system: "24-Gauge Standing Seam Metal",
    hex: "#4A3A2E",
    accentHex: "#6E5747",
    sri: "SRI 34 • Solar-Reflective Coat",
    pairing: "Natural timber, stone accents & mountain modern",
  },
  {
    id: "colonial-storm",
    name: "Colonial Storm Gray",
    system: "Architectural Shingle",
    hex: "#525B66",
    accentHex: "#717C8A",
    sri: "SRI 26 • Cool-Roof Granules",
    pairing: "Coastal clapboard, light gray & navy exteriors",
  },
  {
    id: "forest-pine",
    name: "Forest Pine",
    system: "24-Gauge Standing Seam Metal",
    hex: "#1E3A2F",
    accentHex: "#2E5646",
    sri: "SRI 31 • Alpine Satin Coat",
    pairing: "Timber cabins, stone facades & wooded lots",
  },
  {
    id: "midnight-copper",
    name: "Aged Copper",
    system: "24-Gauge Standing Seam Metal",
    hex: "#8A4B32",
    accentHex: "#A86246",
    sri: "SRI 38 • Rich Metallic Patina",
    pairing: "Brick estates, warm cream stucco & cedar soffits",
  },
  {
    id: "terracotta-clay",
    name: "Terracotta Clay",
    system: "Class-4 Impact Shingle",
    hex: "#8C3D2B",
    accentHex: "#AA523E",
    sri: "SRI 33 • High-Solar Reflectance",
    pairing: "Spanish stucco, desert sandstone & warm brick",
  },
  {
    id: "coastal-pewter",
    name: "Coastal Pewter",
    system: "Architectural Shingle",
    hex: "#7A828C",
    accentHex: "#97A0AB",
    sri: "SRI 30 • Energy-Saving Blend",
    pairing: "White clapboard, sage green & classic colonial",
  },
  {
    id: "arctic-zinc",
    name: "Arctic Zinc",
    system: "24-Gauge Standing Seam Metal",
    hex: "#9AA4AE",
    accentHex: "#B8C1CB",
    sri: "SRI 48 • Cool-Roof Energy Star",
    pairing: "Contemporary glass, concrete & minimalist siding",
  },
];

export const REVIEWS = [
  {
    name: "Rachel & Tom B.",
    neighborhood: "Ridgecrest Hills",
    service: "Architectural Shingle Roof",
    quote:
      "Clearhaven stripped and replaced our entire 2,800 sq ft roof in a day and a half. Not a single stray nail in the driveway, and the ridge vents cooled our upstairs immediately.",
  },
  {
    name: "Marcus D.",
    neighborhood: "Cedar Ridge",
    service: "Standing Seam Metal",
    quote:
      "Their metal fabrication crew custom-bent every valley and fascia trim on site. Crisp lines, zero exposed fasteners, and transparent line-item pricing.",
  },
  {
    name: "Elena V.",
    neighborhood: "Westgate Commercial",
    service: "TPO Flat Roof",
    quote:
      "We had two recurring leaks around rooftop HVAC units. Clearhaven diagnosed the ponding slope, installed tapered polyiso + 60-mil TPO, and stopped it cold.",
  },
];

export const SERVICE_ZIPS = [
  { zip: "80111", area: "Ridgecrest", eta: "Same-day inspection" },
  { zip: "80112", area: "Oakwood", eta: "Same-day inspection" },
  { zip: "80120", area: "Mapleton", eta: "24-hr drone audit" },
  { zip: "80126", area: "Cedar Ridge", eta: "24-hr drone audit" },
  { zip: "80202", area: "Downtown", eta: "Same-day emergency" },
  { zip: "80210", area: "Briarwood", eta: "24-hr drone audit" },
];

export const FAQ_ITEMS = [
  {
    question: "Are your drone roof inspections really free?",
    answer:
      "Yes. We provide a complete photo & moisture inspection report with zero obligation, whether you need a minor flashing repair or a full replacement.",
  },
  {
    question: "How long does a full residential roof replacement take?",
    answer:
      "Most architectural shingle roofs are completed in 1 to 2 days. Custom standing-seam metal roofs typically take 2 to 4 days.",
  },
  {
    question: "Do you help with hail & wind insurance claims?",
    answer:
      "Yes — we document storm damage with high-resolution photos, meet your adjuster on-site, and provide code-compliant estimates.",
  },
  {
    question: "What warranty comes with a Clearhaven roof?",
    answer:
      "Every full replacement includes a 15-year Clearhaven workmanship warranty alongside up to 50-year manufacturer material coverage.",
  },
];
