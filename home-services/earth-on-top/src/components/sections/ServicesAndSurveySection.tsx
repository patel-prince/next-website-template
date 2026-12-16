"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import {
  ArrowRightIcon,
  CheckIcon,
  CloseIcon,
  MapPinIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { CORE_SERVICES, STATS } from "@/data/site";

export function ServicesAndSurveySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeService = CORE_SERVICES.find((s) => s.id === selectedId) ?? null;

  return (
    <section
      id="services"
      className="bg-[var(--bg-page)] py-14 sm:py-16"
      aria-labelledby="details-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Intro Header */}
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                Everything Under One Roof
              </p>
              <h2
                id="details-heading"
                className="mt-2 font-serif text-3xl leading-tight font-bold text-[var(--text-primary)] sm:text-4xl"
              >
                Every detail matters.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] lg:col-span-6">
              A well-built roof defines the architecture of your home and
              protects it for decades. From structural timber framing to slate
              and hand-soldered copper drainage, every joint must work together.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 3-Card + Right Vertical Site-Survey Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 9 cols: 3 Service Cards + Big Stats */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {CORE_SERVICES.map((service, idx) => {
                const isSelected = selectedId === service.id;
                return (
                  <Reveal key={service.id} delayMs={idx * 70}>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId((prev) =>
                          prev === service.id ? null : service.id
                        )
                      }
                      aria-expanded={isSelected}
                      className={`card-lift group flex h-full w-full flex-col overflow-hidden rounded-xl border bg-[var(--card-bg)] text-left ${
                        isSelected
                          ? "border-[var(--brand-accent)] ring-1 ring-[var(--brand-accent)]"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <h3 className="font-serif text-xl font-bold text-[var(--text-primary)]">
                            {service.title}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {service.description}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-ink)]">
                          <span>
                            {isSelected ? "Hide Details" : "View Scope"}
                          </span>
                          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {activeService && (
              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
                      Typical Turnaround: {activeService.turnaround}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-bold text-[var(--text-primary)]">
                      {activeService.title} — What’s Included
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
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
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    aria-label="Close service details"
                    className="rounded-md border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Big Copper Animated Stats */}
            <div className="mt-10 grid grid-cols-1 gap-6 py-4 text-center sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-4xl font-bold text-[var(--brand-ink)] sm:text-5xl">
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3 cols: Vertical On-Site Assessment Sidebar */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm">
              <MapPinIcon className="h-5 w-5 text-[var(--brand-ink)]" />
              <h3 className="mt-3 font-serif text-xl font-bold text-[var(--text-primary)]">
                On-Site Assessment
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Laser roof measurement, timber moisture check, and itemized
                written estimate at your property.
              </p>
              <Link
                href="/contact?service=survey"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-bold text-[var(--brand-accent-text)] transition hover:bg-[var(--brand-accent-hover)]"
              >
                <span>Schedule Visit</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="flex-1 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)]">
              <img
                src="/images/survey-architect.svg"
                alt="Master roofer reviewing architectural roof plans on site"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
