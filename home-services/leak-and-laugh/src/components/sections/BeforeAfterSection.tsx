"use client";

import { useState } from "react";
import { SliderArrowsIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(52);

  return (
    <section
      className="bg-[var(--bg-surface)] py-14 sm:py-16"
      aria-labelledby="before-after-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              Craftsmanship You Can See
            </p>
            <h2
              id="before-after-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              Before & After Bathroom Transformation
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-muted)]">
              Drag the slider to compare a dated 1990s bath against a fresh{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                Leak & Laugh
              </span>{" "}
              remodel.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-8 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-md select-none">
          <div className="relative aspect-[16/9] w-full">
            {/* After image (base) */}
            <img
              src="/images/after-bath.jpg"
              alt="Modern remodeled bathroom with walk-in glass shower and chrome fixtures"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute top-3 right-3 z-10 rounded-xs bg-[var(--brand-primary)] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow">
              After
            </span>

            {/* Before image (clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src="/images/before-bath.jpg"
                alt="Dated 1990s bathroom before renovation"
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 z-10 rounded-xs bg-[#1e2227]/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow">
                Before
              </span>
            </div>

            {/* Divider line & handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow"
              style={{ left: `${position}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--brand-primary)] text-white shadow-lg">
                <SliderArrowsIcon className="h-4 w-4" />
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={95}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Before and after remodel comparison slider"
              className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
