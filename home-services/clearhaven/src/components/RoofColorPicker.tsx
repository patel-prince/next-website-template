"use client";

import Link from "next/link";
import { useState } from "react";
import { ROOF_COLORS } from "@/data/site";

export function RoofColorPicker() {
  const [selectedId, setSelectedId] = useState(ROOF_COLORS[0].id);
  const active = ROOF_COLORS.find((c) => c.id === selectedId) ?? ROOF_COLORS[0];

  return (
    <div className="mt-10 rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 sm:p-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
            Shingle & Metal Finish Explorer
          </p>
          <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            Preview Popular Roof Colors
          </h3>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Compare architectural shingle blends and standing-seam metal
            coatings before requesting physical sample boards.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            {ROOF_COLORS.map((color) => {
              const isSelected = color.id === active.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedId(color.id)}
                  className={`flex items-center gap-2.5 rounded-sm border px-3.5 py-2 text-left text-xs font-bold transition ${
                    isSelected
                      ? "border-[var(--brand-accent)] bg-[var(--bg-elevated)] text-[var(--text-primary)] ring-1 ring-[var(--brand-accent)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:border-[var(--brand-accent)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    className="h-4 w-4 shrink-0 rounded-full border border-white/25"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 lg:col-span-6">
          {/* Texture / Finish Swatch Preview */}
          <div
            className="relative h-44 w-full overflow-hidden rounded-sm border border-white/10 shadow-inner transition-all duration-300 sm:h-52"
            style={{
              background: `repeating-linear-gradient(135deg, ${active.hex}, ${active.hex} 18px, ${active.accentHex} 18px, ${active.accentHex} 36px)`,
            }}
          >
            <span className="absolute right-3 bottom-3 rounded-xs bg-black/75 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
              {active.system}
            </span>
          </div>

          <div className="mt-5">
            <p className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
              {active.name}
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--brand-ink)]">
              {active.sri}
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Best paired with: {active.pairing}
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center rounded-sm bg-[var(--brand-accent)] px-5 py-2.5 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase transition hover:bg-[var(--brand-accent-hover)]"
          >
            Request Sample Board
          </Link>
        </div>
      </div>
    </div>
  );
}
