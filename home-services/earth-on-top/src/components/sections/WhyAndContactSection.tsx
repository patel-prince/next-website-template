"use client";

import Link from "next/link";
import { useState } from "react";
import {
  GearIcon,
  LeafIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { FINISH_SWATCHES, SITE, WHY_PILLARS } from "@/data/site";

const PILLAR_ICONS = [ShieldCheckIcon, UsersIcon, GearIcon, LeafIcon];

export function WhyAndContactSection() {
  const [selectedFinishId, setSelectedFinishId] = useState(
    FINISH_SWATCHES[0].id
  );
  const activeFinish =
    FINISH_SWATCHES.find((f) => f.id === selectedFinishId) ??
    FINISH_SWATCHES[0];

  return (
    <>
      {/* Why EARTH ON TOP? 4-Pillar Trust Band */}
      <section className="bg-[var(--bg-page)] pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <h2 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                  Why {SITE.brandName}?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  Craftsmanship, experience, and dependable scheduling in one
                  in-house team.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-8">
                {WHY_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? ShieldCheckIcon;
                  return (
                    <div key={pillar.title} className="text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--brand-ink)]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="mt-2 text-xs font-bold text-[var(--text-primary)]">
                        {pillar.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        {pillar.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Timber, Roof & Copper Finish Explorer */}
      <section id="finishes" className="bg-[var(--bg-page)] pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                  Material Palette
                </p>
                <h2 className="mt-1 font-serif text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Explore Timber, Slate & Copper Finishes
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Preview our most requested natural materials before your
                  on-site consultation.
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {FINISH_SWATCHES.map((swatch) => {
                    const isSelected = swatch.id === activeFinish.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setSelectedFinishId(swatch.id)}
                        className={`flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition ${
                          isSelected
                            ? "border-[var(--brand-accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] ring-1 ring-[var(--brand-accent)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:border-[var(--brand-accent)]"
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/20"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-6">
                <div
                  className="relative h-40 w-full overflow-hidden rounded-lg border border-black/10 transition-all duration-300"
                  style={{
                    background: `repeating-linear-gradient(135deg, ${activeFinish.hex}, ${activeFinish.hex} 16px, ${activeFinish.accentHex} 16px, ${activeFinish.accentHex} 32px)`,
                  }}
                >
                  <span className="absolute right-3 bottom-3 rounded bg-black/75 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    {activeFinish.category}
                  </span>
                </div>
                <p className="mt-4 font-serif text-xl font-bold text-[var(--text-primary)]">
                  {activeFinish.name}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {activeFinish.note}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Let's Talk About Your Roof Contact Card */}
      <section className="bg-[var(--bg-page)] pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                Contact
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-[var(--text-primary)]">
                Let’s talk about your roof.
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Planning a new timber roof, slate replacement, or custom copper
                gutters? Reach out for a clear, itemized proposal.
              </p>
              <div className="mt-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-md bg-[var(--brand-accent)] px-6 py-2.5 text-xs font-semibold text-[var(--brand-accent-text)] transition hover:bg-[var(--brand-accent-hover)]"
                >
                  Schedule Consultation →
                </Link>
              </div>
            </div>

            <div className="space-y-4 md:col-span-6 md:pl-8">
              <div className="flex items-center gap-3">
                <PhoneIcon className="h-4 w-4 text-[var(--brand-ink)]" />
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="font-serif text-lg font-bold text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MailIcon className="h-4 w-4 text-[var(--brand-ink)]" />
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                    Email / Proposals
                  </p>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-serif text-lg font-bold text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
