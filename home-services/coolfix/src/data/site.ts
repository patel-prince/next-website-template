export interface NavItem {
  label: string;
  href: string;
}

export interface DiagnosticCallout {
  id: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  disclaimer: string;
  popular?: boolean;
  badgeText?: string;
  ctaLabel: string;
  features: string[];
}

export interface ExperienceSlide {
  imageSrc: string;
  imageAlt: string;
  tag: string;
  caption: string;
}

export interface TeamTechnician {
  name: string;
  role: string;
  experience: string;
  specialty: string;
  quote: string;
  initials: string;
  imageSrc: string;
}

export interface FaultCodeItem {
  code: string;
  symptom: string;
  severity: "Urgent" | "Moderate";
  cause: string;
  action: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  serviceTag: string;
}

export const siteConfig = {
  name: "COOLFIX",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  tagline: "Precision AC repair, diagnostics, and commercial cooling care.",
  description:
    "COOLFIX delivers 24/7 emergency AC repair, diagnostic inspections, and commercial HVAC maintenance with licensed technicians.",
  keywords: [
    "AC repair",
    "HVAC service",
    "emergency air conditioning repair",
    "commercial cooling maintenance",
    "AC installation",
  ],
  phone: "+1 (555) 890-4420",
  email: "dispatch@coolfix.example",
  address: "850 Industrial Parkway, Suite 120, Dallas, TX",
  serviceHours: "24/7 Emergency Dispatch · Mon–Sun",
  navItems: [
    { label: "Proof", href: "/#proof" },
    { label: "Experience", href: "/#experience" },
    { label: "Process", href: "/#process" },
    { label: "Team", href: "/#team" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Book", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "AC Response • 24/7",
    title: "Cool Spaces Built For Every Scale",
    description:
      "Our local team handles everything from home calls to commercial service, no contractors.",
    primaryCta: { label: "Book A Repair", href: "/contact" },
    secondaryCta: { label: "Talk to Us", href: "/contact?service=diagnostic" },
    stats: [
      { value: "94%", label: "First-visit repair completion rate" },
      { value: "47 minutes", label: "Average emergency dispatch time" },
    ],
    callouts: [
      {
        id: "filter",
        label: "Front Panel Filter",
        detail:
          "High-density mesh & coil airflow check prevents compressor strain.",
      },
      {
        id: "discharge",
        label: "Multi-Directional Discharge",
        detail:
          "Calibrated louver motors & balanced blower wheel eliminate hot spots.",
      },
      {
        id: "diagnostic",
        label: "Diagnostic Readout",
        detail:
          "Live inverter fault-code & refrigerant pressure telemetry on every call.",
      },
    ] satisfies DiagnosticCallout[],
  },
  proofSection: {
    tag: "01 - The Proof Strip",
    title:
      "We Combine Responsive Service And Proven Technical Expertise To Keep Every Property Running Comfortably.",
    rating: {
      value: "4.9 Rated",
      description:
        "Average rating from 610 verified reviews submitted only after completed invoiced servicing work.",
      reviewers: ["MR", "AK", "JL", "TS", "DN"],
    },
    coverage: {
      value: "$20M Covered",
      description:
        "Annual liability insurance covers residential and commercial properties comprehensively.",
    },
    units: {
      value: "960 Units Managed",
      description:
        "Active servicing agreements for commercial cooling systems and multi-site properties.",
      imageSrc: "/images/condenser-unit.svg",
      imageAlt: "Isometric rooftop AC condenser unit",
    },
    partners: {
      value: "85+ Service Partners",
      description:
        "Long-term partnerships built through reliable service, communication, and accountability.",
      brands: ["Hartel", "Brevik", "Caldor", "Velcor"],
    },
    emergency: {
      title: "Emergency Support",
      description:
        "24/7 same-day response with licensed technicians dispatched within 30 minutes, no surprise charges.",
      ctaLabel: "Get Response Within 60 Min",
      ctaHref: "/contact?service=diagnostic",
    },
    testimonials: [
      {
        quote:
          "Our upstairs split unit threw an E1 fault at 10 PM in July. Marcus arrived in 42 minutes, traced a loose sensor harness, and had cool air running before midnight.",
        author: "Maya R.",
        role: "Homeowner · Residential Repair",
        serviceTag: "42 min dispatch",
      },
      {
        quote:
          "COOLFIX manages 18 rooftop units across our retail plaza. Their preventative coil service cut our summer peak draw noticeably and eliminated surprise breakdowns.",
        author: "Daniel K.",
        role: "Facilities Director · Retail Plaza",
        serviceTag: "Commercial SLA",
      },
      {
        quote:
          "Upfront quote matched the final invoice to the dollar. Clean boot covers, pressure logs emailed right after completion, and zero pushy upsells.",
        author: "Priya S.",
        role: "Clinic Operations · Multi-Split",
        serviceTag: "Verified invoice",
      },
    ] satisfies TestimonialItem[],
  },
  experienceSection: {
    tag: "02 - Experience",
    title: "Experience Taught Us What Really Matters",
    description:
      "Since 2006, we maintain residential and commercial cooling systems with our own certified in-house technicians—never unvetted subcontractors.",
    slides: [
      {
        imageSrc: "/images/experience-field.jpg",
        imageAlt:
          "Two COOLFIX technicians inspecting a commercial rooftop AC condenser",
        tag: "Commercial Condenser",
        caption: "Rooftop pressure & refrigerant telemetry inspection",
      },
      {
        imageSrc: "/images/experience-diagnostics.jpg",
        imageAlt:
          "HVAC technician checking split AC wiring and coils with a digital clamp meter",
        tag: "Split Diagnostics",
        caption: "Live inverter amp-draw & coil thermal delta check",
      },
      {
        imageSrc: "/images/experience-install.jpg",
        imageAlt:
          "HVAC specialist calibrating a commercial ceiling cassette diffuser",
        tag: "Airflow Balancing",
        caption: "Multi-zone ceiling diffuser calibration & commissioning",
      },
    ] satisfies ExperienceSlide[],
    highlights: [
      {
        title: "Solutions Built To Keep Running",
        detail:
          "Root-cause fault diagnostics instead of temporary refrigerant top-offs.",
      },
      {
        title: "Transparent Upfront Quotes",
        detail:
          "Written parts and labor breakdown approved by you before any repair begins.",
      },
    ],
  },
  beforeAfterSection: {
    tag: "03 - Restoration",
    title: "See What A Deep Coil Service Fixes",
    description:
      "Dust-choked evaporator fins force compressors to run hot and spike power bills. Slide to compare a neglected indoor unit against our pressurized chemical & fin-comb restoration.",
    beforeImage: "/images/before-coil.jpg",
    beforeAlt:
      "Dirty split AC evaporator coil clogged with thick dust and debris",
    afterImage: "/images/after-coil.jpg",
    afterAlt:
      "Clean, freshly serviced split AC evaporator coil with gleaming aluminum fins",
    metrics: [
      { value: "+34%", label: "Airflow Restored" },
      { value: "-18%", label: "Compressor Power Draw" },
    ],
  },
  processSection: {
    tag: "04 - Process",
    title: "Your Visit Planned From The Start",
    steps: [
      {
        number: "01",
        title: "Start The Conversation",
        description:
          "Share basic property details and fault symptoms through call, message, or online booking form.",
      },
      {
        number: "02",
        title: "Diagnostic & Clear Quote",
        description:
          "Your technician arrives on schedule, isolates the exact fault, and provides flat-rate pricing.",
      },
      {
        number: "03",
        title: "Precision Repair & Testing",
        description:
          "We complete repairs with OEM-grade components and verify cooling delta and amp draw.",
      },
      {
        number: "04",
        title: "Ongoing System Care",
        description:
          "Receive digital service records, warranty details, and proactive maintenance guidance.",
      },
    ] satisfies ProcessStep[],
  },
  teamSection: {
    tag: "05 - Team Members",
    title: "The Reason Customers Keep Calling Back",
    members: [
      {
        name: "Sam Anderson",
        role: "Lead Service Technician",
        experience: "14 Years HVAC Field Experience",
        specialty: "Inverter Split & VRF Diagnostics",
        quote:
          "Most repeat breakdowns happen because a minor capacitor or drain fault was rushed. We verify every reading before packing up.",
        initials: "SA",
        imageSrc: "/images/tech-sam.jpg",
      },
      {
        name: "Elena Vance",
        role: "Commercial Systems Specialist",
        experience: "11 Years Commercial Cooling",
        specialty: "Rooftop Package & Chiller Units",
        quote:
          "Scheduled preventative checks cut emergency summer downtime for our commercial property partners by over 70%.",
        initials: "EV",
        imageSrc: "/images/tech-elena.jpg",
      },
      {
        name: "Marcus Chen",
        role: "Senior Installation Engineer",
        experience: "9 Years System Commissioning",
        specialty: "High-Efficiency Multi-Zone Installs",
        quote:
          "Proper vacuuming, line-set sizing, and airflow balancing on day one add years to your compressor's lifespan.",
        initials: "MC",
        imageSrc: "/images/tech-marcus.jpg",
      },
    ] satisfies TeamTechnician[],
  },
  pricingSection: {
    tag: "07 - Pricing",
    title: "Choose What Fits Your Cooling Needs",
    tiers: [
      {
        id: "diagnostic",
        name: "Diagnostic Visit",
        price: 99,
        priceLabel: "From $99",
        disclaimer:
          "Final price may change if: Extra faults found after inspection require further testing and access.",
        ctaLabel: "Book A Repair",
        features: [
          "Technician visit and system assessment",
          "Fault diagnosis and clear explanation",
          "Repair recommendation and cost estimate",
          "Arrival window confirmed before dispatch",
          "Repair options explained before approval",
        ],
      },
      {
        id: "standard-repair",
        name: "Standard AC Repair",
        price: 189,
        priceLabel: "From $189",
        popular: true,
        badgeText: "Most Booked",
        disclaimer:
          "Final price may change if: Parts availability and fault complexity may require extra work.",
        ctaLabel: "Book A Repair",
        features: [
          "Common repair labour and adjustment",
          "Basic replacement parts where suitable",
          "System testing before completion",
          "Performance check after repair completion",
          "Clear explanation of work completed",
        ],
      },
      {
        id: "installation",
        name: "Air Conditioning Installation",
        price: 2490,
        priceLabel: "From $2,490",
        disclaimer:
          "Final price may change if: System capacity and installation location may vary.",
        ctaLabel: "Book A Repair",
        features: [
          "New system installation and setup",
          "Standard mounting and commissioning",
          "Operating guidance after completion",
          "Early signs of future issues identified",
          "Service summary provided after completion",
        ],
      },
    ] satisfies PricingTier[],
    commercialCard: {
      title: "For Properties With Bigger Requirements",
      description:
        "Scoping and custom maintenance proposals developed after understanding your multi-unit or commercial site requirements.",
      ctaLabel: "Request Proposal",
      ctaHref: "/contact?service=commercial",
      imageSrc: "/images/commercial-building.svg",
      imageAlt: "Isometric commercial building with rooftop HVAC equipment",
    },
  },
  faultLookupSection: {
    tag: "06 - Fault Lookup",
    title: "Instant AC Error & Symptom Checker",
    subtitle:
      "Select a display error code or symptom to see the likely cause before booking a technician.",
    faults: [
      {
        code: "E1",
        symptom: "High Pressure / Overheat Protection",
        severity: "Urgent",
        cause:
          "Blocked outdoor condenser coils, failed condenser fan motor, or refrigerant overcharge.",
        action:
          "Power off the unit and book a diagnostic pressure & condenser fan check.",
      },
      {
        code: "E4",
        symptom: "Compressor Discharge Sensor Fault",
        severity: "Urgent",
        cause:
          "Low refrigerant level, faulty discharge thermistor, or inverter board current spike.",
        action:
          "Requires leak test, sensor ohm check, and inverter board inspection.",
      },
      {
        code: "F0",
        symptom: "Refrigerant Shortage / Line Leak",
        severity: "Urgent",
        cause:
          "Flare nut micro-leak or corroded evaporator hairpin causing pressure drop.",
        action:
          "Nitrogen pressure test, flare re-torquing, vacuuming, and weighed recharge.",
      },
      {
        code: "Warm Air",
        symptom: "Fan Runs But Vents Blow Warm",
        severity: "Moderate",
        cause:
          "Failed run capacitor, tripped outdoor breaker, or low refrigerant charge.",
        action:
          "Standard capacitor & compressor amp-draw diagnostic restores cooling fast.",
      },
      {
        code: "Water Leak",
        symptom: "Indoor Unit Dripping Water",
        severity: "Moderate",
        cause:
          "Algae/sludge blockage in condensate drain line or frozen evaporator coil.",
        action:
          "Pressurized drain flush, pan sanitization, and coil airflow check.",
      },
    ] satisfies FaultCodeItem[],
  },
  faqs: [
    {
      question: "How fast can COOLFIX dispatch an emergency technician?",
      answer:
        "Our average emergency dispatch time is 47 minutes across metro zones, with 24/7 availability and live SMS arrival updates.",
    },
    {
      question: "Do you charge extra for nights or weekend diagnostic calls?",
      answer:
        "No surprise markups. You see the flat diagnostic or standard repair rate upfront before we dispatch.",
    },
    {
      question: "Do you handle commercial rooftop and VRF systems?",
      answer:
        "Yes. We actively manage 960+ commercial and multi-site cooling units under annual SLA agreements with $20M liability coverage.",
    },
    {
      question: "What warranty covers completed COOLFIX repairs?",
      answer:
        "Every repair includes a 12-month workmanship warranty plus manufacturer coverage on OEM replacement components.",
    },
  ] satisfies FaqItem[],
  legal: {
    lastUpdated: "December 2026",
    privacySections: [
      {
        heading: "Information We Collect",
        body: "When you request a repair or commercial proposal, we collect your name, email, phone number, property type, and unit fault details solely to dispatch technicians and confirm your appointment.",
      },
      {
        heading: "How We Use Your Data",
        body: "We use your contact details to coordinate dispatch, issue digital service records, and provide warranty support. We never sell or share customer data with third-party marketers.",
      },
    ],
    termsSections: [
      {
        heading: "Upfront Estimates & Approvals",
        body: "Listed starting prices cover standard diagnostic and repair scopes. Any additional parts or complex access requirements are quoted in writing and approved by you before work proceeds.",
      },
      {
        heading: "Workmanship Warranty",
        body: "Completed repairs carry a 12-month workmanship guarantee against the same fault.",
      },
    ],
  },
};
