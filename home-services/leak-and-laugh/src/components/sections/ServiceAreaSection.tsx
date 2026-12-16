"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, MapPinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SERVICE_AREA_ZIPS } from "@/data/site";

export function ServiceAreaSection() {
  const [zipInput, setZipInput] = useState("");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const normalized = (checkedZip ?? "").trim();
  const matchedZone = SERVICE_AREA_ZIPS.find((z) => z.zip === normalized);
  const isFiveDigit = /^\d{5}$/.test(normalized);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    setCheckedZip(zipInput);
  }

  return (
    <section
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-page)] py-12"
      aria-labelledby="service-area-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
                Local Dispatch Coverage
              </p>
              <h2
                id="service-area-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]"
              >
                Check Same-Day Availability in Your Area
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Enter your 5-digit ZIP code or tap a neighborhood below to see
                typical arrival times.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {SERVICE_AREA_ZIPS.map((item) => {
                  const active = normalized === item.zip;
                  return (
                    <button
                      key={item.zip}
                      type="button"
                      onClick={() => {
                        setZipInput(item.zip);
                        setCheckedZip(item.zip);
                      }}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        active
                          ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand-primary)]"
                      }`}
                    >
                      {item.area} ({item.zip})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:col-span-6">
              <form onSubmit={handleCheck} className="flex gap-2">
                <div className="relative flex-1">
                  <MapPinIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--brand-primary)]" />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={zipInput}
                    onChange={(e) => setZipInput(e.target.value)}
                    placeholder="Enter 5-digit ZIP (e.g. 97201)"
                    aria-label="ZIP code for service area check"
                    className="w-full rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] py-2.5 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xs bg-[var(--brand-primary)] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-primary-hover)]"
                >
                  Check ZIP
                </button>
              </form>

              {checkedZip !== null && (
                <div className="mt-4 rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] p-3.5 text-sm">
                  {matchedZone ? (
                    <div className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-bold text-[var(--text-primary)]">
                          Same-day service available in {matchedZone.area} (
                          {matchedZone.zip})!
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                          Typical technician arrival: {matchedZone.eta}.{" "}
                          <Link
                            href="/contact"
                            className="font-semibold text-[var(--brand-primary)] underline"
                          >
                            Book your slot
                          </Link>
                        </p>
                      </div>
                    </div>
                  ) : isFiveDigit ? (
                    <p className="text-xs text-[var(--text-muted)]">
                      ZIP{" "}
                      <span className="font-bold text-[var(--text-primary)]">
                        {normalized}
                      </span>{" "}
                      is in our extended service zone —{" "}
                      <Link
                        href="/contact"
                        className="font-semibold text-[var(--brand-primary)] underline"
                      >
                        request a callback
                      </Link>{" "}
                      to confirm next-day availability.
                    </p>
                  ) : (
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                      Please enter a valid 5-digit ZIP code.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
