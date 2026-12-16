"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRightIcon,
  BathIcon,
  CheckIcon,
  ClockIcon,
  CloudRainIcon,
  DropletsIcon,
  FlameIcon,
  WavesIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig, type ServiceItem } from "@/data/site";

const serviceDetails: Record<
  string,
  { duration: string; priceNote: string; included: string[] }
> = {
  general: {
    duration: "45–90 mins",
    priceNote: "From $89 · $0 Call-Out Fee",
    included: [
      "Full tap, mixer, toilet & pipe joint inspection",
      "Static water pressure & isolation valve check",
      "Clean, pressure-tested repair with genuine brass/PEX fittings",
    ],
  },
  "hot-water": {
    duration: "1–3 hours",
    priceNote: "From $149 · Same-Day Swap",
    included: [
      "Gas, electric & heat-pump thermostat and element testing",
      "Tempering & pressure-relief valve safety check",
      "Tank flush or instantaneous descaling with 5-year install warranty",
    ],
  },
  drains: {
    duration: "45–75 mins",
    priceNote: "From $129 · 1-Yr Guarantee",
    included: [
      "4,000 PSI hydro-jetting for grease, silt & tree-root clearing",
      "HD fiber-optic sewer camera flow verification",
      "Enzyme bio-treatment to prevent recurring buildup",
    ],
  },
  bathroom: {
    duration: "3–7 days",
    priceNote: "Fixed-Quote Renovation",
    included: [
      "Rough-in copper/PEX relocation & waterproofing coordination",
      "Vanity, concealed cistern, rain shower & freestanding bath fit-off",
      "Licensed certification & spotless final handover",
    ],
  },
  roofing: {
    duration: "2–4 hours",
    priceNote: "From $189 · Storm-Ready",
    included: [
      "Roof flashing, valley & box-gutter leak pinpointing",
      "Downpipe clearing & stormwater connection repair",
      "Corrosion-resistant Colorbond & zincalume sealing",
    ],
  },
};

function ServiceCardIcon({ icon }: { icon: ServiceItem["icon"] }) {
  if (icon === "droplets") return <DropletsIcon className="h-4 w-4" />;
  if (icon === "flame") return <FlameIcon className="h-4 w-4" />;
  if (icon === "waves") return <WavesIcon className="h-4 w-4" />;
  if (icon === "bath") return <BathIcon className="h-4 w-4" />;
  return <CloudRainIcon className="h-4 w-4" />;
}

export function ServicesSection() {
  const { servicesSection } = siteConfig;
  const [selectedId, setSelectedId] = useState(servicesSection.items[0].id);
  const [bathCount, setBathCount] = useState<"small" | "large">("small");
  const selectedItem =
    servicesSection.items.find((s) => s.id === selectedId) ??
    servicesSection.items[0];
  const detail = serviceDetails[selectedItem.id] ?? serviceDetails.general;

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-cream px-4 py-14 text-cream-foreground sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="animate-tracking-settle font-mono text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                {servicesSection.eyebrow}
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                <MaskedWords text={servicesSection.title} />
              </h2>
            </div>

            <Link
              href={servicesSection.ctaHref}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider transition-colors hover:text-primary"
            >
              <span>{servicesSection.ctaLabel}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {servicesSection.items.map((item, idx) => {
            const active = item.id === selectedId;
            return (
              <Reveal key={item.id} delayMs={idx * 70}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={active}
                  className={`group flex h-full w-full flex-col justify-between overflow-hidden rounded-sm border bg-[#0f0e0d] text-left text-[#f8f5f0] transition-all duration-200 hover:-translate-y-1 ${
                    active
                      ? "border-primary ring-1 ring-primary"
                      : "border-[#2c2722] hover:border-primary/70"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/11] w-full overflow-hidden border-b border-[#2c2722]">
                      <Image
                        src={item.imageSrc}
                        alt={item.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-primary/40 bg-[#1a1714] text-primary">
                        <ServiceCardIcon icon={item.icon} />
                      </span>
                      <h3 className="mt-3 font-mono text-xs font-bold tracking-wider uppercase group-hover:text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-[#a89f94]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 px-4 pb-4 font-mono text-[10px] font-bold tracking-wider text-primary uppercase">
                    <span>{active ? "VIEWING DETAILS" : "LEARN MORE"}</span>
                    <ArrowRightIcon className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Service Detail Preview Panel */}
        <div className="mt-6 grid gap-6 rounded-sm border border-[#2c2722] bg-[#0f0e0d] p-6 text-[#f8f5f0] lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-primary/50 bg-[#1a1714] text-primary">
                <ServiceCardIcon icon={selectedItem.icon} />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                  {detail.priceNote}
                </p>
                <h3 className="font-serif text-xl font-semibold">
                  {selectedItem.title}
                </h3>
              </div>
            </div>
            <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[#a89f94]">
              <ClockIcon className="h-3.5 w-3.5 text-primary" />
              <span>Typical duration: {detail.duration}</span>
            </p>
          </div>

          <ul className="space-y-2 lg:col-span-5">
            {detail.included.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2 text-xs leading-5 text-[#f8f5f0]/90"
              >
                <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{line}</span>
              </li>
            ))}
            {selectedItem.id === "hot-water" && (
              <li className="mt-3 rounded-sm border border-[#2c2722] bg-[#141210] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-primary uppercase">
                    Quick System Sizing
                  </span>
                  <div className="flex gap-1.5">
                    {(
                      [
                        { id: "small", label: "1–2 Baths" },
                        { id: "large", label: "3+ Baths" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBathCount(opt.id)}
                        aria-pressed={bathCount === opt.id}
                        className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                          bathCount === opt.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-[#2c2722] bg-[#0b0a09] text-[#a89f94] hover:text-[#f8f5f0]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-[#f8f5f0]/85">
                  {bathCount === "small"
                    ? "Recommended: 24L/min Continuous-Flow Gas or 160L Heat-Pump Tank."
                    : "Recommended: 32L/min High-Flow Gas or 270L+ Heat-Pump Tank for multi-shower homes."}
                </p>
              </li>
            )}
          </ul>

          <div className="flex lg:col-span-3 lg:justify-end">
            <Link
              href={
                selectedItem.id === "hot-water"
                  ? `/contact?service=hot-water&note=${encodeURIComponent(
                      bathCount === "small"
                        ? "Hot water inquiry (1–2 Baths): 24L/min Continuous-Flow Gas or 160L Heat-Pump."
                        : "Hot water inquiry (3+ Baths): 32L/min High-Flow Gas or 270L+ Heat-Pump Tank."
                    )}`
                  : `/contact?service=${selectedItem.id}`
              }
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-primary px-5 font-mono text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover lg:w-auto"
            >
              <span>BOOK THIS SERVICE</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
