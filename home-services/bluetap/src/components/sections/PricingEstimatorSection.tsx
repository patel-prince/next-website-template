"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

const flatRates = [
  {
    id: "general",
    label: "Call-Out Fee",
    price: "$0",
    detail: "Zero call-out fee during standard hours with any approved job.",
  },
  {
    id: "general-leak",
    label: "Leak Detection",
    price: "From $89",
    detail: "Acoustic & pressure testing for hidden wall or slab leaks.",
  },
  {
    id: "drains",
    label: "Blocked Drains",
    price: "From $129",
    detail: "High-pressure jetting & camera check to restore full flow.",
  },
  {
    id: "hot-water",
    label: "Hot Water Service",
    price: "From $149",
    detail: "Gas, electric, and heat-pump diagnostics, valves & flushes.",
  },
] as const;

const jobTypes = [
  { id: "general", label: "General / Leak", base: 89 },
  { id: "hot-water", label: "Hot Water", base: 149 },
  { id: "drains", label: "Blocked Drain", base: 129 },
  { id: "bathroom", label: "Bathroom Reno", base: 950 },
  { id: "roofing", label: "Roof & Gutter", base: 189 },
] as const;

const propertySizes = [
  { id: "small", label: "1 Bath / Unit", factor: 1 },
  { id: "medium", label: "2–3 Bath Home", factor: 1.25 },
  { id: "commercial", label: "Commercial", factor: 1.55 },
] as const;

export function PricingEstimatorSection() {
  const [jobId, setJobId] =
    useState<(typeof jobTypes)[number]["id"]>("general");
  const [sizeId, setSizeId] =
    useState<(typeof propertySizes)[number]["id"]>("medium");
  const [timing, setTiming] = useState<"standard" | "emergency">("standard");

  const job = jobTypes.find((j) => j.id === jobId) ?? jobTypes[0];
  const size = propertySizes.find((s) => s.id === sizeId) ?? propertySizes[1];
  const low = Math.round(job.base * size.factor);
  const high = Math.round(low * 1.35);

  const note = `Fast estimate: ${job.label}, ${size.label}, ${timing}, est. $${low.toLocaleString()}–$${high.toLocaleString()}.`;
  const quoteHref = `/contact?service=${job.id}&note=${encodeURIComponent(note)}`;

  return (
    <section
      id="pricing"
      className="scroll-mt-24 border-b border-border bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="animate-tracking-settle font-mono text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                UPFRONT PRICING
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                <MaskedWords text="Transparent Plumbing Rates" />
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-5 text-muted-foreground">
              Every job is quoted clearly upfront before work begins—no hidden
              hourly surprises.
            </p>
          </div>
        </Reveal>

        {/* 4 Flat-rate summary cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flatRates.map((rate, idx) => (
            <Reveal key={rate.label} delayMs={idx * 60}>
              <SpotlightCard className="h-full p-5">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-primary uppercase">
                    {rate.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-foreground">
                    {rate.price}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {rate.detail}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        {/* Interactive 10-second job estimator */}
        <Reveal delayMs={120}>
          <div className="mt-6 grid gap-6 rounded-sm border border-primary/40 bg-surface p-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-primary uppercase">
                  INSTANT JOB ESTIMATOR
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-foreground sm:text-2xl">
                  Calculate Your Ballpark Quote
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    1. Service
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {jobTypes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setJobId(item.id)}
                        aria-pressed={jobId === item.id}
                        className={`rounded-sm border px-3 py-1.5 text-left font-mono text-[11px] font-semibold transition-colors ${
                          jobId === item.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    2. Property
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {propertySizes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSizeId(item.id)}
                        aria-pressed={sizeId === item.id}
                        className={`rounded-sm border px-3 py-1.5 text-left font-mono text-[11px] font-semibold transition-colors ${
                          sizeId === item.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] text-muted-foreground uppercase">
                    3. Urgency
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {(
                      [
                        { id: "standard", label: "Standard Same-Day" },
                        { id: "emergency", label: "24/7 Emergency" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTiming(opt.id)}
                        aria-pressed={timing === opt.id}
                        className={`rounded-sm border px-3 py-1.5 text-left font-mono text-[11px] font-semibold transition-colors ${
                          timing === opt.id
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-border bg-background p-5 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-wider text-primary uppercase">
                  Estimated Range
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-foreground">
                  ${low.toLocaleString()} &ndash; ${high.toLocaleString()}
                </p>
                <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckIcon className="h-3.5 w-3.5 text-primary" />
                    <span>Fixed quote before work starts</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="h-3.5 w-3.5 text-primary" />
                    <span>Licensed &amp; insured workmanship</span>
                  </li>
                </ul>
              </div>

              <Link
                href={quoteHref}
                className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 font-mono text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <span>REQUEST THIS QUOTE</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
