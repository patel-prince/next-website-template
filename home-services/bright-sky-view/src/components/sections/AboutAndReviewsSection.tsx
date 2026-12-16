"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  CheckIcon,
  ChevronDownIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { CRAFT_PILLARS, FAQ_ITEMS, REVIEWS, SERVICE_ZIPS } from "@/data/site";

const STATS = [
  { target: 22, suffix: "+", label: "Years Master Roofing" },
  { target: 4100, suffix: "+", label: "Roofs & Skylights Fitted" },
  { target: 15, suffix: " Yr", label: "Written Workmanship" },
  { target: 99, suffix: "%", label: "On-Schedule Completion" },
];

export function AboutAndReviewsSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [zipInput, setZipInput] = useState("");
  const [checkedZip, setCheckedZip] = useState<string | null>(null);

  const marquee = [...CRAFT_PILLARS, ...CRAFT_PILLARS];
  const normalized = (checkedZip ?? "").trim();
  const matchedZone = SERVICE_ZIPS.find((z) => z.zip === normalized);
  const isFiveDigit = /^\d{5}$/.test(normalized);

  return (
    <>
      {/* About & Animated Craftsmanship Counters */}
      <section
        id="about"
        className="bg-[var(--bg-page)] py-16"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                Traditional Craft • Modern Weatherproofing
              </p>
              <h2
                id="about-heading"
                className="mt-2 leading-none text-[var(--text-primary)]"
              >
                <span className="font-serif text-3xl italic sm:text-4xl">
                  Built above{" "}
                </span>
                <span className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
                  THE ORDINARY.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                Bright Sky View pairs heritage slate, clay tile, and copper
                leadwork with thermal leak detection and architectural
                skylights. Every project is photographed before, during, and
                after completion.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 text-center"
              >
                <p className="font-display text-3xl font-bold text-[var(--brand-ink)] sm:text-4xl">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Craftsmanship Marquee */}
          <div className="group mt-10 overflow-hidden border border-[var(--border-subtle)] bg-[var(--card-bg)] px-6 py-4">
            <div className="animate-brand-marquee items-center gap-12">
              {marquee.map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-display text-xs font-bold tracking-[0.2em] text-[var(--text-primary)]/80 uppercase"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section
        id="reviews"
        className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16"
        aria-labelledby="reviews-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2 id="reviews-heading" className="leading-none">
                <span className="font-serif text-3xl italic sm:text-4xl">
                  Client{" "}
                </span>
                <span className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
                  REVIEWS.
                </span>
              </h2>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                HOMEOWNERS & ARCHITECTS ACROSS TOWN.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.map((review, idx) => (
              <Reveal key={review.name} delayMs={idx * 80}>
                <article className="card-editorial flex h-full flex-col justify-between border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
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
                    <p className="font-serif text-base font-semibold capitalize text-[var(--text-primary)]">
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
        </div>
      </section>

      {/* ZIP Checker & FAQ Accordion */}
      <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
                Local Survey Zones
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] uppercase">
                CHECK YOUR POSTCODE / ZIP.
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {SERVICE_ZIPS.map((z) => (
                  <button
                    key={z.zip}
                    type="button"
                    onClick={() => {
                      setZipInput(z.zip);
                      setCheckedZip(z.zip);
                    }}
                    className={`border px-3 py-1 text-xs font-semibold transition ${
                      normalized === z.zip
                        ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-white"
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
                    aria-label="ZIP code"
                    className="w-full border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2.5 pr-3 pl-9 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[var(--brand-accent-hover)]"
                >
                  Check
                </button>
              </form>

              {checkedZip !== null && (
                <div className="mt-4 border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs">
                  {matchedZone ? (
                    <div className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <p>
                        <span className="font-bold">{matchedZone.area}</span> (
                        {matchedZone.zip}) — {matchedZone.eta}.{" "}
                        <Link
                          href="/contact"
                          className="font-bold text-[var(--brand-ink)] underline"
                        >
                          Book survey
                        </Link>
                      </p>
                    </div>
                  ) : isFiveDigit ? (
                    <p className="text-[var(--text-muted)]">
                      ZIP <span className="font-bold">{normalized}</span> is in
                      our extended coverage area —{" "}
                      <Link
                        href="/contact"
                        className="font-bold text-[var(--brand-ink)] underline"
                      >
                        request a callback
                      </Link>
                      .
                    </p>
                  ) : (
                    <p className="text-amber-700 dark:text-amber-300">
                      Please enter a valid 5-digit ZIP code.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
              Survey & Warranty Answers
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] uppercase">
              FREQUENTLY ASKED QUESTIONS.
            </h3>

            <div className="mt-5 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className="border border-[var(--border-subtle)] bg-[var(--card-bg)]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface)]"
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
          </div>
        </div>
      </section>

      {/* Final Spotlight CTA */}
      <section aria-label="Book a survey CTA">
        <SpotlightSurface
          className="bg-[var(--brand-accent)] py-14 text-center text-white"
          glowColor="rgba(255, 255, 255, 0.22)"
        >
          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
            <p className="font-serif text-3xl italic sm:text-4xl">
              Ready for a clearer view above?
            </p>
            <p className="mt-2 text-sm text-white/90">
              Schedule a free 4K drone & loft survey with an itemized fixed
              quote.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="bg-white px-7 py-3 text-xs font-bold tracking-[0.14em] text-[var(--brand-accent)] uppercase transition hover:bg-white/90"
              >
                GET A QUOTE →
              </Link>
              <a
                href="tel:+15557348820"
                className="border border-white/50 px-7 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition hover:bg-white/10"
              >
                CALL (555) 734-8820
              </a>
            </div>
          </div>
        </SpotlightSurface>
      </section>
    </>
  );
}
