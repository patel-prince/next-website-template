export interface NavItem {
  label: string;
  href: string;
}

export interface SelectedWorkItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  system: string;
  warranty: string;
  image: string;
}

export interface ServiceGridItem {
  id: string;
  title: string;
  priceLabel: string;
  highlighted?: boolean;
  iconKey:
    | "repair"
    | "tiled"
    | "slate"
    | "flat"
    | "leak"
    | "ridge"
    | "flashing"
    | "chimney"
    | "skylight"
    | "gutter"
    | "storm"
    | "drone";
  turnaround: string;
  summary: string;
  included: string[];
}

export const SITE = {
  brandName: "BRIGHT SKY VIEW",
  brandTagline: "ROOFING & SKYLIGHTS",
  serviceAreaLabel: "METRO & SURROUNDING AREAS",
  heroHeadlineTop: "SOLID",
  heroHeadlineItalic: "from the top.",
  heroSubheadline:
    "Expert roofing & architectural skylights. Lasting protection.",
  watermarkHero: "ROOFING",
  watermarkServices: "SERVICES",
  phoneDisplay: "(555) 734-8820",
  phoneHref: "tel:+15557348820",
  email: "quotes@brightskyview.com",
  address: "290 Limestone Way, Suite 140",
  hours: "Mon – Sat: 7:00 AM – 6:00 PM • 24/7 Emergency Cover",
  licenseNumber: "Licensed & Insured #BSV-90418",
  copyrightYear: "2026",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "SERVICES", href: "/#services" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "ABOUT", href: "/#about" },
  { label: "REVIEWS", href: "/#reviews" },
];

export const SELECTED_WORK: SelectedWorkItem[] = [
  {
    id: "slate-roofing",
    title: "Slate roofing",
    subtitle: "Natural blue-gray Welsh-grade slate & copper dormer flashing",
    location: "Westfield Manor",
    system: "Natural Riven Slate",
    warranty: "50-Yr Structural",
    image: "/images/work-slate.svg",
  },
  {
    id: "flat-roofs",
    title: "Flat roofs",
    subtitle: "Standing-seam zinc & seamless EPDM extension roofing",
    location: "Harborview Extension",
    system: "Warm-Deck EPDM & Zinc",
    warranty: "25-Yr Waterproof",
    image: "/images/work-flat.jpg",
  },
  {
    id: "tiled-roofs",
    title: "Tiled roofs",
    subtitle: "Hand-laid terracotta clay tiles with dry-fix ridge cresting",
    location: "Oakridge Heritage",
    system: "Clay Rosemary Tile",
    warranty: "40-Yr Weather",
    image: "/images/work-tiled.svg",
  },
];

export const TWELVE_SERVICES: ServiceGridItem[] = [
  {
    id: "repairs",
    title: "Roof repairs",
    priceLabel: "From $220",
    highlighted: true,
    iconKey: "repair",
    turnaround: "Same-day / 24h",
    summary:
      "Fast diagnosis and permanent repair for slipped tiles, storm tears, valley leaks, and weathered mortar.",
    included: [
      "Full photographic roof & loft inspection",
      "Matching slate, clay, or architectural shingle swap",
      "Weatherproof membrane & flashing reseal",
    ],
  },
  {
    id: "tiled",
    title: "New tiled roofs",
    priceLabel: "From $6,800",
    iconKey: "tiled",
    turnaround: "3–5 Days",
    summary:
      "Complete strip-and-retile installations using breathable underlayment, treated battens, and dry-ridge systems.",
    included: [
      "Scaffold erection & full waste clearance",
      "Breathable felt & treated timber battens",
      "Dry-fix ventilated ridge & hip system",
    ],
  },
  {
    id: "slate",
    title: "Slate roofing",
    priceLabel: "From $115/m²",
    iconKey: "slate",
    turnaround: "4–7 Days",
    summary:
      "Hand-graded natural slate roofing fixed with copper nails and traditional lead/copper valley detailing.",
    included: [
      "Natural quarried slate grading & sorting",
      "Heavy-gauge copper clout nail fixing",
      "15-year Bright Sky View workmanship cover",
    ],
  },
  {
    id: "flat",
    title: "Flat roofing",
    priceLabel: "From $95/m²",
    iconKey: "flat",
    turnaround: "1–3 Days",
    summary:
      "Single-piece EPDM rubber, GRP fiberglass, and tapered warm-deck flat roof systems with zero ponding.",
    included: [
      "OSB3 structural deck & vapor barrier",
      "Tapered PIR insulation for positive fall",
      "Seamless perimeter trim & upstand flashing",
    ],
  },
  {
    id: "leak",
    title: "Leak detection",
    priceLabel: "From $160",
    iconKey: "leak",
    turnaround: "Same-day",
    summary:
      "Thermal moisture tracing and pinpoint leak diagnostics around skylights, valleys, and parapet walls.",
    included: [
      "Infrared thermal dampness scan",
      "Attic & underside felt inspection",
      "Itemized photo report & repair quote",
    ],
  },
  {
    id: "ridge",
    title: "Ridge tile repairs",
    priceLabel: "From $290",
    iconKey: "ridge",
    turnaround: "1 Day",
    summary:
      "Re-bedding loose ridge caps or upgrading to mechanically fixed dry-ridge ventilation systems.",
    included: [
      "Removal of cracked mortar & debris",
      "Mechanical stainless-steel ridge clamping",
      "Continuous eaves-to-ridge airflow",
    ],
  },
  {
    id: "flashing",
    title: "Lead & copper flashing",
    priceLabel: "From $340",
    iconKey: "flashing",
    turnaround: "1 Day",
    summary:
      "Code-4 & Code-5 lead and architectural copper step-flashing, aprons, and expansion joints.",
    included: [
      "Brickwork chase cutting & repointing",
      "Patination oil finish to prevent streaking",
      "Flexible expansion joints at abutments",
    ],
  },
  {
    id: "chimney",
    title: "Chimney repairs",
    priceLabel: "From $380",
    iconKey: "chimney",
    turnaround: "1–2 Days",
    summary:
      "Chimney stack repointing, lead tray installation, crown resurfacing, and bird-guard cowl fitting.",
    included: [
      "Lime mortar repointing & flaunching",
      "Chimney pot & rain cowl installation",
      "Full chimney saddle & back-gutter seal",
    ],
  },
  {
    id: "skylights",
    title: "Skylight installation",
    priceLabel: "From $1,250",
    iconKey: "skylight",
    turnaround: "1 Day",
    summary:
      "Daylight-flooding architectural roof windows and sun tunnels with triple-glazed thermal seals.",
    included: [
      "Rafter trimming & structural framing",
      "Custom apron flashing & vapor collar",
      "Solar-reflective laminated safety glass",
    ],
  },
  {
    id: "gutter",
    title: "Gutter & fascia care",
    priceLabel: "From $240",
    iconKey: "gutter",
    turnaround: "Half Day",
    summary:
      "Seamless aluminum & cast-effect gutters, UPVC/timber fascias, vented soffits, and leaf guards.",
    included: [
      "Laser-leveled downspout fall alignment",
      "Eaves protector tray installation",
      "Full rainwater flow test",
    ],
  },
  {
    id: "storm",
    title: "Storm tarping",
    priceLabel: "From $260",
    iconKey: "storm",
    turnaround: "2–4 Hrs",
    summary:
      "24/7 emergency weatherproofing for wind-lifted tiles, fallen branches, and sudden roof breaches.",
    included: [
      "Heavy-duty reinforced batten tarping",
      "Insurance claim photo documentation",
      "Priority scheduling for permanent fix",
    ],
  },
  {
    id: "drone",
    title: "Drone roof surveys",
    priceLabel: "Free w/ Quote",
    iconKey: "drone",
    turnaround: "24 Hours",
    summary:
      "4K aerial roof & chimney surveys without scaffolding — ideal for pre-purchase or storm checks.",
    included: [
      "20+ high-res aerial close-ups",
      "Tile, flashing & gutter condition notes",
      "Transparent repair-vs-replace breakdown",
    ],
  },
];

export const SERVICE_OPTIONS = [
  { id: "repairs", label: "Roof Repairs & Leak Detection" },
  { id: "tiled", label: "New Tiled Roof" },
  { id: "slate", label: "Natural Slate Roofing" },
  { id: "flat", label: "Flat Roof (EPDM / Zinc)" },
  { id: "skylights", label: "Skylight & Roof Window Install" },
  { id: "chimney", label: "Chimney & Flashing Restoration" },
];

export const CRAFT_PILLARS = [
  "NATURAL SLATE SPECIALISTS",
  "ARCHITECTURAL SKYLIGHTS",
  "COPPER & LEAD FLASHING",
  "WARM-DECK FLAT ROOFS",
  "15-YEAR WORKMANSHIP COVER",
  "FREE 4K DRONE SURVEYS",
];

export const REVIEWS = [
  {
    name: "claire & Julian H.",
    location: "Westfield Manor",
    service: "Slate Roofing & Skylights",
    quote:
      "Bright Sky View replaced our 90-year-old slate pitch and added two vaulted skylights over the stairwell. The copper valley work looks like architectural art.",
  },
  {
    name: "Owen P.",
    location: "Harborview",
    service: "Flat Roof Extension",
    quote:
      "Zero ponding, clean zinc fascia lines, and they finished ahead of schedule. Their itemized quote didn't move by a single dollar.",
  },
  {
    name: "Nadia S.",
    location: "Oakridge Heritage",
    service: "Chimney & Ridge Repair",
    quote:
      "We called about a persistent chimney leak two other roofers missed. They traced it with thermal imaging in 20 minutes and rebuilt the lead flashing the next day.",
  },
];

export const SERVICE_ZIPS = [
  { zip: "10012", area: "Westfield", eta: "Same-day drone check" },
  { zip: "10014", area: "Harborview", eta: "Same-day dispatch" },
  { zip: "10023", area: "Oakridge", eta: "24-hr survey" },
  { zip: "10028", area: "Northgate", eta: "24-hr survey" },
  { zip: "10036", area: "Midtown", eta: "Same-day emergency" },
];

export const FAQ_ITEMS = [
  {
    question: "How quickly can you inspect a roof leak or storm damage?",
    answer:
      "We offer same-day emergency tarping and 24-hour 4K drone surveys across our core metro service zones.",
  },
  {
    question: "Do you install skylights into existing slate or tiled roofs?",
    answer:
      "Yes — we trim rafters cleanly, fit thermal vapor collars, and flash new skylights seamlessly into natural slate, clay tile, or flat roofs.",
  },
  {
    question: "Are your quotes fixed price or estimates?",
    answer:
      "After our physical or drone inspection, we provide a fixed, itemized written proposal with zero hidden scaffolding or waste-removal surcharges.",
  },
  {
    question: "What workmanship warranty does Bright Sky View provide?",
    answer:
      "Every full roof replacement carries our 15-year written workmanship guarantee alongside 25-to-50-year material warranties.",
  },
];

export interface RoofMaterialRow {
  system: string;
  lifespan: string;
  weatherRating: string;
  warranty: string;
  bestFor: string;
}

export interface RoofFinishOption {
  id: string;
  name: string;
  category: string;
  hex: string;
  accentHex: string;
  note: string;
}

export const ROOF_MATERIAL_ROWS: RoofMaterialRow[] = [
  {
    system: "Natural Riven Slate",
    lifespan: "75–100+ Years",
    weatherRating: "140 MPH • Fireproof Class A",
    warranty: "50-Yr Quarry + 15-Yr Labor",
    bestFor: "Heritage stone, brick & period homes",
  },
  {
    system: "Clay Rosemary Tile",
    lifespan: "50–65 Years",
    weatherRating: "130 MPH • Freeze-Thaw Tested",
    warranty: "40-Yr Weather + 15-Yr Labor",
    bestFor: "Traditional pitched roofs & warm facades",
  },
  {
    system: "Warm-Deck EPDM & Zinc",
    lifespan: "35–50 Years",
    weatherRating: "Zero-Ponding Tapered Fall",
    warranty: "25-Yr Waterproof",
    bestFor: "Modern flat extensions & dormers",
  },
  {
    system: "Architectural Skylights",
    lifespan: "30–40 Years",
    weatherRating: "Triple-Glazed • Hail Laminated",
    warranty: "20-Yr Seal + 15-Yr Flashing",
    bestFor: "Vaulted ceilings, lofts & dark stairwells",
  },
];

export const SURVEY_PROCESS_STEPS = [
  {
    step: "01",
    title: "4K Drone & Loft Survey",
    detail:
      "We inspect tiles, valleys, lead/copper flashing, and attic felt with zero scaffolding needed.",
  },
  {
    step: "02",
    title: "Fixed Itemized Quote",
    detail:
      "Clear written scope covering scaffold, waste skip, breathable felt, and exact finish specs.",
  },
  {
    step: "03",
    title: "Precision Installation",
    detail:
      "Heritage slate, clay tile, or warm-deck flat roofing installed by our in-house master roofers.",
  },
  {
    step: "04",
    title: "Photo Audit & 15-Yr Cover",
    detail:
      "Before-and-after drone sign-off, spotless clean-up, and registered 15-year workmanship warranty.",
  },
];

export const ROOF_FINISHES: RoofFinishOption[] = [
  {
    id: "welsh-slate",
    name: "Welsh Blue-Gray Slate",
    category: "Natural Riven Slate",
    hex: "#3A424D",
    accentHex: "#515C6B",
    note: "Hand-split natural stone with subtle mineral texture and copper nail fixing.",
  },
  {
    id: "rosemary-clay",
    name: "Terracotta Rosemary Clay",
    category: "Kiln-Fired Clay Tile",
    hex: "#A84C29",
    accentHex: "#C7623B",
    note: "Warm kiln-fired clay that deepens in character over decades.",
  },
  {
    id: "standing-zinc",
    name: "Quartz Standing-Seam Zinc",
    category: "Architectural Flat / Dormer",
    hex: "#586069",
    accentHex: "#737D88",
    note: "Self-healing architectural zinc patina for crisp contemporary extensions.",
  },
  {
    id: "aged-copper",
    name: "Hand-Dressed Copper",
    category: "Valleys, Dormers & Flashing",
    hex: "#8F5135",
    accentHex: "#B06A4A",
    note: "Traditional soldered copper valleys and chimney aprons built to outlast a century.",
  },
  {
    id: "charcoal-epdm",
    name: "Matte Charcoal EPDM",
    category: "Warm-Deck Flat Membrane",
    hex: "#25282C",
    accentHex: "#393E45",
    note: "Seamless single-piece membrane over tapered PIR thermal insulation.",
  },
  {
    id: "heather-slate",
    name: "Heather Purple Slate",
    category: "Natural Riven Slate",
    hex: "#4C4452",
    accentHex: "#665B6E",
    note: "Rich plum-charcoal natural slate prized on Victorian & Edwardian roofs.",
  },
  {
    id: "verdigris-copper",
    name: "Oxidized Verdigris",
    category: "Aged Architectural Copper",
    hex: "#3E6B62",
    accentHex: "#558C81",
    note: "Pre-weathered sea-green copper patina for dormers, turrets, and bays.",
  },
  {
    id: "cotswold-buff",
    name: "Cotswold Buff",
    category: "Kiln-Fired Clay Tile",
    hex: "#A88E6C",
    accentHex: "#C4A985",
    note: "Warm limestone-toned clay tile that pairs naturally with honey stone.",
  },
  {
    id: "anthracite-zinc",
    name: "Anthracite Zinc",
    category: "Standing-Seam Metal",
    hex: "#2C3036",
    accentHex: "#434952",
    note: "Deep velvet-black pre-weathered zinc for crisp contemporary rooflines.",
  },
  {
    id: "sage-heritage",
    name: "Sage Heritage Tile",
    category: "Glazed Architectural Tile",
    hex: "#526658",
    accentHex: "#6D8574",
    note: "Muted moss-sage ceramic glaze suited to wooded and coastal settings.",
  },
];
