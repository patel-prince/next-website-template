"use client";

import Link from "next/link";
import { useState } from "react";
import { BrightSkySelect } from "@/components/BrightSkySelect";
import { Reveal } from "@/components/Reveal";

const PROJECT_TYPES = [
  { value: "repairs", label: "Roof Repairs & Flashing" },
  { value: "tiled", label: "New Clay / Concrete Tiled Roof" },
  { value: "slate", label: "Natural Slate Roofing" },
  { value: "flat", label: "Flat EPDM / Zinc Roof" },
  { value: "skylights", label: "Architectural Skylight Install" },
];

const AREA_OPTIONS = [
  { value: "60", label: "Small / Extension (~60 m²)" },
  { value: "110", label: "Standard Home (~110 m²)" },
  { value: "170", label: "Large / Heritage Home (~170 m²)" },
];

const RATES: Record<string, [number, number]> = {
  repairs: [220, 780],
  tiled: [82, 115],
  slate: [115, 165],
  flat: [95, 135],
  skylights: [1250, 2400],
};

export function SkylightAndEstimatorSection() {
  const [projectType, setProjectType] = useState("slate");
  const [area, setArea] = useState("110");

  const isFlatRate = projectType === "repairs" || projectType === "skylights";
  const [low, high] = RATES[projectType] ?? RATES.slate;
  const sqm = Number(area) || 110;
  const lowTotal = isFlatRate ? low : Math.round((low * sqm) / 100) * 100;
  const highTotal = isFlatRate ? high : Math.round((high * sqm) / 100) * 100;

  return (
    <section
      id="estimator"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16"
      aria-labelledby="estimator-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Architectural Skylight Feature */}
        <Reveal className="lg:col-span-6">
          <div className="overflow-hidden border border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-sm">
            <img
              src="/images/work-skylight.svg"
              alt="Architectural skylight window flooding a vaulted timber ceiling with natural daylight"
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
              Signature Daylight Architecture
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
              Bring the Bright Sky View Indoors
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Precision-trimmed rafters, triple-glazed thermal glass, and
              hand-dressed copper or lead aprons so your new roof window never
              leaks.
            </p>
          </div>
        </Reveal>

        {/* Right: Interactive Roof & Skylight Estimator */}
        <Reveal delayMs={100} className="lg:col-span-6">
          <div className="border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm sm:p-8">
            <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
              Instant Ballpark Calculator
            </p>
            <h2
              id="estimator-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] uppercase"
            >
              ESTIMATE YOUR PROJECT.
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                  Roofing or Skylight Scope
                </label>
                <BrightSkySelect
                  value={projectType}
                  onValueChange={setProjectType}
                  options={PROJECT_TYPES}
                />
              </div>

              {!isFlatRate && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase">
                    Approximate Roof Area
                  </label>
                  <BrightSkySelect
                    value={area}
                    onValueChange={setArea}
                    options={AREA_OPTIONS}
                  />
                </div>
              )}
            </div>

            <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                Estimated Guide Range
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-[var(--brand-ink)]">
                ${lowTotal.toLocaleString()} – ${highTotal.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Fixed written quote confirmed after your free roof survey.
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={`/contact?service=${projectType}`}
                className="inline-flex w-full items-center justify-center bg-[var(--brand-accent)] py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[var(--brand-accent-hover)]"
              >
                Book Fixed-Price Survey →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
