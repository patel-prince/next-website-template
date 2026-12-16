"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, GaugeIcon } from "@/components/Icons";

const serviceOptions = [
  { id: "diagnostic", label: "Diagnostic", base: 99 },
  { id: "repair", label: "Standard Repair", base: 189 },
  { id: "install", label: "New Installation", base: 2490 },
] as const;

const roomSizes = [
  {
    id: "small",
    label: "Up to 600 sq ft",
    btu: "18,000 BTU (1.5 Ton)",
    multiplier: 1,
  },
  {
    id: "medium",
    label: "600–1,200 sq ft",
    btu: "30,000 BTU (2.5 Ton)",
    multiplier: 1.2,
  },
  {
    id: "large",
    label: "1,200+ sq ft",
    btu: "48,000+ BTU (4+ Ton)",
    multiplier: 1.45,
  },
] as const;

export function CostEstimator() {
  const [propertyType, setPropertyType] = useState<
    "residential" | "commercial"
  >("residential");
  const [serviceId, setServiceId] =
    useState<(typeof serviceOptions)[number]["id"]>("repair");
  const [sizeId, setSizeId] =
    useState<(typeof roomSizes)[number]["id"]>("medium");
  const [units, setUnits] = useState(1);

  const selectedService =
    serviceOptions.find((s) => s.id === serviceId) ?? serviceOptions[1];
  const selectedSize = roomSizes.find((r) => r.id === sizeId) ?? roomSizes[1];

  const commercialFactor = propertyType === "commercial" ? 1.15 : 1;
  const unitFactor = units === 1 ? 1 : 1 + (units - 1) * 0.85;
  const lowEstimate = Math.round(
    selectedService.base *
      selectedSize.multiplier *
      commercialFactor *
      unitFactor
  );
  const highEstimate = Math.round(lowEstimate * 1.28);

  const note = `Estimate inquiry: ${propertyType}, ${selectedService.label}, ${units} unit(s), ${selectedSize.label} (~${selectedSize.btu}), est. $${lowEstimate.toLocaleString()}–$${highEstimate.toLocaleString()}.`;
  const bookingHref = `/contact?service=${selectedService.id}&property=${propertyType}&note=${encodeURIComponent(note)}`;

  return (
    <div className="mt-8 rounded-xl border border-border bg-background/85 p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-primary-glow uppercase">
            <GaugeIcon className="h-3.5 w-3.5" />
            <span>Instant Repair &amp; BTU Estimator</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Configure your property and unit count for a live ballpark quote.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-border bg-surface p-1">
          {(["residential", "commercial"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setPropertyType(type)}
              aria-pressed={propertyType === type}
              className={`rounded-md px-3 py-1.5 font-mono text-xs capitalize transition-colors ${
                propertyType === type
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-center">
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
          {/* Service */}
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Service Type
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              {serviceOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setServiceId(opt.id)}
                  aria-pressed={serviceId === opt.id}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    serviceId === opt.id
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Coverage / BTU */}
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Coverage Area
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              {roomSizes.map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSizeId(size.id)}
                  aria-pressed={sizeId === size.id}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                    sizeId === size.id
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          {/* Units */}
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              AC Units
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[1, 2, 3, 4].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setUnits(count)}
                  aria-pressed={units === count}
                  className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                    units === count
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {count === 4 ? "4+" : count}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result box */}
        <div className="flex flex-col justify-between rounded-xl border border-primary/40 bg-surface p-5 lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Recommended Capacity
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-primary-glow">
              {selectedSize.btu}
            </p>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              Estimated Range
            </p>
            <p className="mt-0.5 text-2xl font-semibold tracking-tight text-foreground">
              ${lowEstimate.toLocaleString()} &ndash; $
              {highEstimate.toLocaleString()}
            </p>
          </div>

          <Link
            href={bookingHref}
            className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            <span>Book With Estimate</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
