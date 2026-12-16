"use client";

import Link from "next/link";
import { useState } from "react";
import { EarthOnTopSelect } from "@/components/EarthOnTopSelect";
import {
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import {
  CLIENT_REVIEWS,
  FAQ_ITEMS,
  MATERIAL_TABLE,
  SERVICE_ZIPS,
} from "@/data/site";

const ESTIMATE_TYPES = [
  { value: "carpentry", label: "Timber Framing & Carpentry" },
  { value: "roofing", label: "Slate / Clay Tile Roofing" },
  { value: "copperwork", label: "Copper Gutters & Flashing" },
];

const AREA_SIZES = [
  { value: "80", label: "Compact (~80 m²)" },
  { value: "140", label: "Standard Home (~140 m²)" },
  { value: "220", label: "Large Estate (~220 m²)" },
];

const RATES: Record<string, [number, number]> = {
  carpentry: [75, 115],
  roofing: [95, 145],
  copperwork: [45, 75],
};

export function DetailedRoofingSection() {
  const [scope, setScope] = useState("roofing");
  const [area, setArea] = useState("140");
  const [sliderPos, setSliderPos] = useState(52);
  const [zipInput, setZipInput] = useState("");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const sqm = Number(area) || 140;
  const [lowRate, highRate] = RATES[scope] ?? RATES.roofing;
  const lowTotal = Math.round((lowRate * sqm) / 100) * 100;
  const highTotal = Math.round((highRate * sqm) / 100) * 100;

  const normalized = (checkedZip ?? "").trim();
  const matchedZone = SERVICE_ZIPS.find((z) => z.zip === normalized);
  const isFiveDigit = /^\d{5}$/.test(normalized);

  return (
    <section className="bg-[var(--bg-page)] pb-14">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        {/* Interactive Before & After Roof Transformation Slider */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                  Transformation
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Before & After Roof & Timber Rebuild
                </h2>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Drag slider to compare weathered roof vs. new slate, white oak &
                copper.
              </p>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] select-none">
              <img
                src="/images/after-roof.svg"
                alt="New slate roof with white oak porch posts and copper gutters"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute top-3 right-3 z-10 rounded bg-[var(--brand-accent)] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                After
              </span>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/before-roof.svg"
                  alt="Weathered moss-stained roof before restoration"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 z-10 rounded bg-[#231F1B]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                  Before
                </span>
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow"
                style={{ left: `${sliderPos}%` }}
              />
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after roof comparison slider"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </Reveal>

        {/* Interactive Before & After Roof Transformation Slider */}
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                  Transformation
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Before & After Roof & Timber Rebuild
                </h2>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Drag slider to compare weathered roof vs. new slate, white oak &
                copper.
              </p>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] select-none">
              <img
                src="/images/after-roof.svg"
                alt="New slate roof with white oak porch posts and copper gutters"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute top-3 right-3 z-10 rounded bg-[var(--brand-accent)] px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                After
              </span>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src="/images/before-roof.svg"
                  alt="Weathered moss-stained roof before restoration"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 z-10 rounded bg-[#231F1B]/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                  Before
                </span>
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow"
                style={{ left: `${sliderPos}%` }}
              />
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after roof comparison slider"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </Reveal>

        {/* Estimator + Material Comparison */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                Instant Ballpark
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold text-[var(--text-primary)]">
                Roof & Carpentry Estimator
              </h2>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--text-primary)]">
                    Project Scope
                  </label>
                  <EarthOnTopSelect
                    value={scope}
                    onValueChange={setScope}
                    options={ESTIMATE_TYPES}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[var(--text-primary)]">
                    Estimated Area
                  </label>
                  <EarthOnTopSelect
                    value={area}
                    onValueChange={setArea}
                    options={AREA_SIZES}
                  />
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <p className="text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  Estimated Range
                </p>
                <p className="mt-1 font-serif text-3xl font-bold text-[var(--brand-ink)]">
                  ${lowTotal.toLocaleString()} – ${highTotal.toLocaleString()}
                </p>
              </div>

              <Link
                href={`/contact?service=${scope}`}
                className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[var(--brand-accent)] py-2.5 text-xs font-semibold text-[var(--brand-accent-text)] transition hover:bg-[var(--brand-accent-hover)]"
              >
                Lock In Exact Quote →
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-sm">
              <div className="border-b border-[var(--border-subtle)] px-6 py-4">
                <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                  Timber, Slate & Copper Comparison
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[var(--bg-surface)] text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                    <tr>
                      <th className="px-5 py-3">Material</th>
                      <th className="px-5 py-3">Lifespan</th>
                      <th className="px-5 py-3">Rating</th>
                      <th className="px-5 py-3">Warranty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    {MATERIAL_TABLE.map((row) => (
                      <tr key={row.material}>
                        <td className="px-5 py-3.5 font-serif font-bold text-[var(--text-primary)]">
                          {row.material}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[var(--brand-ink)]">
                          {row.lifespan}
                        </td>
                        <td className="px-5 py-3.5 text-[var(--text-muted)]">
                          {row.rating}
                        </td>
                        <td className="px-5 py-3.5 text-[var(--text-muted)]">
                          {row.warranty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Client Reviews */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CLIENT_REVIEWS.map((review, idx) => (
            <Reveal key={review.name} delayMs={idx * 70}>
              <article className="card-lift flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                <div>
                  <div className="flex items-center gap-1 text-[var(--brand-ink)]">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <StarIcon
                        key={starIdx}
                        className="h-4 w-4 fill-current"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                  <p className="font-serif text-sm font-bold text-[var(--text-primary)]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {review.location} •{" "}
                    <span className="font-semibold text-[var(--brand-ink)]">
                      {review.service}
                    </span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ZIP Checker + FAQ */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 lg:col-span-5">
            <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
              Check Service Area ZIP
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SERVICE_ZIPS.map((z) => (
                <button
                  key={z.zip}
                  type="button"
                  onClick={() => {
                    setZipInput(z.zip);
                    setCheckedZip(z.zip);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    normalized === z.zip
                      ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-white"
                      : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)]"
                  }`}
                >
                  {z.area} ({z.zip})
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCheckedZip(zipInput);
              }}
              className="mt-4 flex gap-2"
            >
              <div className="relative flex-1">
                <MapPinIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--brand-ink)]" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  placeholder="Enter 5-digit ZIP"
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[var(--brand-accent)] px-4 py-2 text-xs font-semibold text-[var(--brand-accent-text)] hover:bg-[var(--brand-accent-hover)]"
              >
                Check
              </button>
            </form>
            {checkedZip !== null && (
              <div className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                {matchedZone ? (
                  <p className="flex items-center gap-2 text-[var(--text-primary)]">
                    <CheckIcon className="h-4 w-4 text-emerald-600" />
                    <span>
                      <strong>{matchedZone.area}</strong> — {matchedZone.eta}
                    </span>
                  </p>
                ) : isFiveDigit ? (
                  <p className="text-[var(--text-muted)]">
                    ZIP <strong>{normalized}</strong> is in our extended zone.
                  </p>
                ) : (
                  <p className="text-amber-700 dark:text-amber-300">
                    Enter a valid 5-digit ZIP code.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)]"
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 text-[var(--brand-ink)] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-sm text-[var(--text-muted)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
