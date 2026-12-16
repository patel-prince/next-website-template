"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, CloseIcon, ServiceLineArtIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SITE, TWELVE_SERVICES } from "@/data/site";

export function ServicesGridSection() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const activeService =
    TWELVE_SERVICES.find((s) => s.id === selectedServiceId) ?? null;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[var(--bg-page)] pt-8 pb-16"
      aria-labelledby="services-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading + Giant Watermark */}
        <div className="relative flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-0 hidden font-display text-[130px] leading-none font-bold tracking-tight text-[var(--watermark)] uppercase select-none md:block"
          >
            {SITE.watermarkServices}
          </p>

          <Reveal className="relative z-10">
            <p className="font-serif text-3xl italic text-[var(--text-primary)] sm:text-4xl">
              Over your head.
            </p>
            <h2
              id="services-grid-heading"
              className="mt-1 font-display text-4xl leading-none font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-6xl"
            >
              UNDER OUR CARE.
            </h2>
          </Reveal>

          <p className="relative z-10 text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase sm:text-right">
            TWELVE WAYS WE KEEP YOU COVERED.
          </p>
        </div>

        {/* 12-Card Interactive Grid */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TWELVE_SERVICES.map((service, idx) => {
            const isHighlighted = Boolean(service.highlighted);
            const isSelected = selectedServiceId === service.id;

            return (
              <Reveal key={service.id} delayMs={idx * 40}>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedServiceId((prev) =>
                      prev === service.id ? null : service.id
                    )
                  }
                  aria-expanded={isSelected}
                  className={`card-editorial group flex h-full w-full flex-col items-center justify-between border px-5 py-7 text-center ${
                    isHighlighted
                      ? "border-[var(--brand-accent)] bg-[var(--brand-accent)] text-white"
                      : isSelected
                        ? "border-[var(--brand-accent)] bg-[var(--card-bg)] text-[var(--text-primary)] ring-1 ring-[var(--brand-accent)]"
                        : "border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--text-primary)]"
                  }`}
                >
                  <div className="relative flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute h-14 w-14 rounded-full border transition-all duration-500 group-hover:scale-125 ${
                        isHighlighted
                          ? "border-white/0 group-hover:border-white/35"
                          : "border-[var(--brand-accent)]/0 group-hover:border-[var(--brand-accent)]/35"
                      }`}
                    />
                    <ServiceLineArtIcon
                      iconKey={service.iconKey}
                      className={`h-10 w-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 ${
                        isHighlighted
                          ? "text-white"
                          : "text-[var(--text-primary)]"
                      }`}
                    />
                  </div>

                  <div className="mt-5">
                    <p className="font-serif text-base font-medium">
                      {service.title}
                    </p>
                    <p
                      className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${
                        isHighlighted
                          ? "text-white/90"
                          : "text-[var(--brand-ink)]"
                      }`}
                    >
                      <span>{service.priceLabel}</span>
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Selected Service Scope Drawer */}
        {activeService && (
          <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="max-w-2xl">
                <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
                  {activeService.priceLabel} • Turnaround:{" "}
                  {activeService.turnaround}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[var(--text-primary)]">
                  {activeService.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {activeService.summary}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {activeService.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                    >
                      <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-ink)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/contact"
                  className="bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-accent-hover)]"
                >
                  Book This Service →
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedServiceId(null)}
                  aria-label="Close service details"
                  className="border border-[var(--border-subtle)] p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
