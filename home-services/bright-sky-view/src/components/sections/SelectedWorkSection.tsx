"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, CloseIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SELECTED_WORK } from "@/data/site";

export function SelectedWorkSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const activeWork = SELECTED_WORK.find((w) => w.id === selectedId) ?? null;

  return (
    <section
      id="projects"
      className="bg-[var(--bg-page)] pb-16"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2
              id="selected-work-heading"
              className="leading-none text-[var(--text-primary)]"
            >
              <span className="font-serif text-3xl italic sm:text-5xl">
                Selected{" "}
              </span>
              <span className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
                WORK.
              </span>
            </h2>
            <p className="max-w-xs text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase sm:text-right">
              QUALITY ROOFING & SKYLIGHTS ACROSS LOCAL HOMES.
            </p>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SELECTED_WORK.map((item, idx) => {
            const isSelected = selectedId === item.id;
            return (
              <Reveal key={item.id} delayMs={idx * 90}>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedId((prev) => (prev === item.id ? null : item.id))
                  }
                  className="group w-full text-left"
                >
                  <div
                    className={`aspect-[4/3] overflow-hidden border transition ${
                      isSelected
                        ? "border-[var(--brand-accent)] ring-2 ring-[var(--brand-accent)]/30"
                        : "border-[var(--border-subtle)]"
                    } bg-[var(--card-bg)]`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-serif text-lg font-medium text-[var(--text-primary)] transition group-hover:text-[var(--brand-ink)]">
                      {item.title} →
                    </span>
                    <span className="text-[10px] font-bold tracking-widest text-[var(--text-muted)] uppercase">
                      {item.warranty}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Expandable Project Spec Drawer */}
        {activeWork && (
          <div className="mt-6 flex flex-col justify-between gap-4 border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
                {activeWork.location} • {activeWork.system} •{" "}
                {activeWork.warranty}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[var(--text-primary)]">
                {activeWork.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {activeWork.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-accent-hover)]"
              >
                <span>Quote Similar Project</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close project details"
                className="border border-[var(--border-subtle)] p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
