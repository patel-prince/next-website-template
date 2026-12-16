"use client";

import Link from "next/link";
import { useState } from "react";
import { ClearhavenSelect } from "@/components/ClearhavenSelect";
import { Reveal } from "@/components/Reveal";
import { STORM_CLAIM_STEPS } from "@/data/site";

const SIZE_OPTIONS = [
  { value: "1500", label: "Under 1,800 sq ft (Compact Home)" },
  { value: "2400", label: "1,800 – 2,800 sq ft (Standard Home)" },
  { value: "3400", label: "2,800 – 4,000+ sq ft (Large / Custom)" },
];

const MATERIAL_OPTIONS = [
  { value: "shingle", label: "Architectural Shingles (130 MPH)" },
  { value: "impact", label: "Class-4 Impact Shingles (Hail Rated)" },
  { value: "metal", label: "Standing Seam Metal (50+ Yr)" },
];

const RATE_PER_SQFT: Record<string, [number, number]> = {
  shingle: [4.6, 6.2],
  impact: [5.5, 7.3],
  metal: [9.5, 13.5],
};

export function EstimatorSection() {
  const [sqft, setSqft] = useState("2400");
  const [material, setMaterial] = useState("shingle");
  const [stories, setStories] = useState<"1" | "2">("2");

  const sizeNum = Number(sqft) || 2400;
  const [lowRate, highRate] = RATE_PER_SQFT[material] ?? RATE_PER_SQFT.shingle;
  const storyMultiplier = stories === "2" ? 1.08 : 1;
  const lowEstimate =
    Math.round((sizeNum * lowRate * storyMultiplier) / 100) * 100;
  const highEstimate =
    Math.round((sizeNum * highRate * storyMultiplier) / 100) * 100;

  return (
    <section
      id="estimator"
      className="bg-[var(--bg-page)] py-16"
      aria-labelledby="estimator-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Interactive Roof Cost Estimator */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-xl sm:p-7">
              <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
                Instant Roof Ballpark
              </p>
              <h2
                id="estimator-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]"
              >
                Roof Replacement Cost Estimator
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Includes full tear-off, synthetic underlayment, ridge venting,
                and magnetic nail sweep.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    Home Footprint
                  </label>
                  <ClearhavenSelect
                    value={sqft}
                    onValueChange={setSqft}
                    options={SIZE_OPTIONS}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    Roofing System
                  </label>
                  <ClearhavenSelect
                    value={material}
                    onValueChange={setMaterial}
                    options={MATERIAL_OPTIONS}
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]">
                    Home Height / Pitch Access
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setStories("1")}
                      className={`rounded-sm border py-2 text-xs font-bold uppercase transition ${
                        stories === "1"
                          ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[var(--brand-accent-text)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                      }`}
                    >
                      1 Story
                    </button>
                    <button
                      type="button"
                      onClick={() => setStories("2")}
                      className={`rounded-sm border py-2 text-xs font-bold uppercase transition ${
                        stories === "2"
                          ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[var(--brand-accent-text)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)]"
                      }`}
                    >
                      2+ Stories
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <p className="text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  Estimated Installed Range
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold text-[var(--brand-ink)]">
                  ${lowEstimate.toLocaleString()} – $
                  {highEstimate.toLocaleString()}
                </p>
                <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                  Exact line-item quote confirmed after free drone measurement.
                </p>
              </div>

              <Link
                href={`/contact?service=${material === "metal" ? "metal" : "shingle"}`}
                className="mt-5 flex w-full items-center justify-center rounded-sm bg-[var(--brand-accent)] py-3 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase transition hover:bg-[var(--brand-accent-hover)]"
              >
                Lock In Exact Drone Quote
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Right: 4-Step Storm & Insurance Claim Process */}
        <div className="lg:col-span-7">
          <Reveal delayMs={80}>
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
              Zero-Stress Process
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              From Drone Inspection to 50-Year Protection
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Whether you are paying out-of-pocket or filing a hail/wind
              insurance claim, we handle every step transparently.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STORM_CLAIM_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="card-sheen rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-5"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent)] text-xs font-extrabold text-[var(--brand-accent-text)]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
