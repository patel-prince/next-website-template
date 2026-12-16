"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { FAQ_ITEMS, REVIEWS, SERVICE_ZIPS } from "@/data/site";

export function ReviewsAndFaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [zipInput, setZipInput] = useState("");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const normalized = (checkedZip ?? "").trim();
  const matchedZone = SERVICE_ZIPS.find((z) => z.zip === normalized);
  const isFiveDigit = /^\d{5}$/.test(normalized);

  return (
    <>
      {/* Homeowner Reviews */}
      <section
        className="bg-[var(--bg-page)] py-16"
        aria-labelledby="reviews-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
                Verified Homeowners & Property Managers
              </p>
              <h2
                id="reviews-heading"
                className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
              >
                5-Star Roofing Reviews
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <Reveal key={review.name} delayMs={idx * 80}>
                <article className="card-sheen flex h-full flex-col justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                  <div>
                    <div
                      className="flex items-center gap-1 text-[var(--brand-ink)]"
                      aria-label="5 out of 5 stars"
                    >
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

                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {review.neighborhood} •{" "}
                      <span className="font-semibold text-[var(--brand-ink)]">
                        {review.service}
                      </span>
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Checker + FAQ */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left: ZIP Checker */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
                  Drone Inspection Coverage
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
                  Check Your ZIP Code
                </h2>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  Tap a neighborhood or enter your ZIP for same-day storm &
                  roofing inspection availability.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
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
                          ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-[var(--brand-accent-text)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--brand-accent)]"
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
                      aria-label="Enter ZIP code"
                      className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2.5 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-sm bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-extrabold text-[var(--brand-accent-text)] uppercase transition hover:bg-[var(--brand-accent-hover)]"
                  >
                    Check
                  </button>
                </form>

                {checkedZip !== null && (
                  <div className="mt-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs">
                    {matchedZone ? (
                      <div className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <p className="text-[var(--text-primary)]">
                          <span className="font-bold">{matchedZone.area}</span>{" "}
                          ({matchedZone.zip}) — {matchedZone.eta}.{" "}
                          <Link
                            href="/contact"
                            className="font-bold text-[var(--brand-ink)] underline"
                          >
                            Book now
                          </Link>
                        </p>
                      </div>
                    ) : isFiveDigit ? (
                      <p className="text-[var(--text-muted)]">
                        ZIP <span className="font-bold">{normalized}</span> is
                        in our extended metro zone —{" "}
                        <Link
                          href="/contact"
                          className="font-bold text-[var(--brand-ink)] underline"
                        >
                          schedule a call
                        </Link>
                        .
                      </p>
                    ) : (
                      <p className="text-amber-400">
                        Please enter a valid 5-digit ZIP code.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
                Clear Answers
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)]">
                Roofing & Warranty FAQs
              </h2>

              <div className="mt-5 space-y-3">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)] transition hover:bg-[var(--bg-elevated)]"
                      >
                        <span>{item.question}</span>
                        <ChevronDownIcon
                          className={`h-4 w-4 shrink-0 text-[var(--brand-ink)] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-sm leading-relaxed text-[var(--text-muted)]">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final Spotlight CTA Banner */}
      <section aria-label="Schedule inspection CTA">
        <SpotlightSurface className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 text-center">
          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
              Protect Your Biggest Investment
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
              Ready for a Free Drone Roof Inspection?
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Get a clear photo report, honest repair-vs-replace advice, and a
              locked-in flat-rate quote.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-sm bg-[var(--brand-accent)] px-7 py-3 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase shadow-md transition hover:bg-[var(--brand-accent-hover)]"
              >
                SCHEDULE FREE INSPECTION
              </Link>
              <a
                href="tel:+15559147200"
                className="inline-flex items-center rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] px-7 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase transition hover:border-[var(--brand-accent)]"
              >
                CALL (555) 914-7200
              </a>
            </div>
          </div>
        </SpotlightSurface>
      </section>
    </>
  );
}
