"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import {
  ROOF_FINISHES,
  ROOF_MATERIAL_ROWS,
  SURVEY_PROCESS_STEPS,
} from "@/data/site";

export function CraftAndMaterialsSection() {
  const [selectedFinishId, setSelectedFinishId] = useState(ROOF_FINISHES[0].id);
  const activeFinish =
    ROOF_FINISHES.find((f) => f.id === selectedFinishId) ?? ROOF_FINISHES[0];

  return (
    <section
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-16"
      aria-labelledby="materials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 4-Step Survey-to-Warranty Process */}
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                How We Work
              </p>
              <h2
                id="materials-heading"
                className="mt-1 leading-none text-[var(--text-primary)]"
              >
                <span className="font-serif text-3xl italic sm:text-4xl">
                  From survey{" "}
                </span>
                <span className="font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
                  TO SIGN-OFF.
                </span>
              </h2>
            </div>
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              FOUR TRANSPARENT STAGES.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SURVEY_PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <div className="card-editorial h-full border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center bg-[var(--brand-accent)] font-display text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Material Comparison Table */}
        <Reveal delayMs={80}>
          <div className="mt-12 overflow-hidden border border-[var(--border-subtle)] bg-[var(--card-bg)]">
            <div className="border-b border-[var(--border-subtle)] px-6 py-4">
              <h3 className="font-display text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
                ROOFING MATERIAL COMPARISON
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--bg-surface)] text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  <tr>
                    <th className="px-6 py-3.5">System</th>
                    <th className="px-6 py-3.5">Lifespan</th>
                    <th className="px-6 py-3.5">Weather & Fire</th>
                    <th className="px-6 py-3.5">Warranty</th>
                    <th className="px-6 py-3.5">Ideal For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {ROOF_MATERIAL_ROWS.map((row) => (
                    <tr
                      key={row.system}
                      className="transition hover:bg-[var(--bg-surface)]"
                    >
                      <td className="px-6 py-3.5 font-serif font-semibold text-[var(--text-primary)]">
                        {row.system}
                      </td>
                      <td className="px-6 py-3.5 font-bold text-[var(--brand-ink)]">
                        {row.lifespan}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[var(--text-muted)]">
                        {row.weatherRating}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[var(--text-muted)]">
                        {row.warranty}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-[var(--text-muted)]">
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        {/* Interactive Slate, Clay & Metal Finish Explorer */}
        <Reveal delayMs={120}>
          <div className="mt-10 grid grid-cols-1 items-center gap-8 border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                Material Finish Explorer
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--text-primary)]">
                Explore Slate, Clay & Metal Finishes
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Select a finish to preview texture and request physical samples
                during your home survey.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {ROOF_FINISHES.map((finish) => {
                  const isActive = finish.id === activeFinish.id;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => setSelectedFinishId(finish.id)}
                      className={`flex items-center gap-2 border px-3.5 py-2 text-xs font-bold transition ${
                        isActive
                          ? "border-[var(--brand-accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] ring-1 ring-[var(--brand-accent)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:border-[var(--brand-accent)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: finish.hex }}
                      />
                      <span>{finish.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-6">
              <div
                className="relative h-40 w-full overflow-hidden border border-black/10 transition-all duration-300"
                style={{
                  background: `repeating-linear-gradient(135deg, ${activeFinish.hex}, ${activeFinish.hex} 16px, ${activeFinish.accentHex} 16px, ${activeFinish.accentHex} 32px)`,
                }}
              >
                <span className="absolute right-3 bottom-3 bg-black/75 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                  {activeFinish.category}
                </span>
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-[var(--text-primary)]">
                {activeFinish.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {activeFinish.note}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-accent-hover)]"
              >
                Request Physical Samples →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
