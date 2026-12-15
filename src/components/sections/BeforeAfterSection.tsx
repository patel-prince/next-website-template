"use client";

import Image from "next/image";
import { useState } from "react";
import { MoveHorizontalIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);

  return (
    <section className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-10 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Visible Results
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                See the hydro-wash difference inside your AC
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Drag the slider to compare clogged evaporator fins packed with
                dust and allergens against a sanitized, free-flowing EcoBreeze
                coil.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { label: "Before", value: 85 },
                  { label: "50 / 50", value: 50 },
                  { label: "After", value: 15 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      position === preset.value
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-muted text-foreground hover:bg-mint-soft"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-muted select-none">
                {/* Clean (After) base layer */}
                <Image
                  src="/images/after-coil.jpg"
                  alt="Spotless sanitized AC evaporator coils after EcoBreeze hydro-wash"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />

                {/* Dirty (Before) clipped overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <Image
                    src="/images/before-coil.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                </div>

                {/* Labels */}
                <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-slate-900/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full bg-primary/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                  After EcoBreeze
                </span>

                {/* Vertical divider & handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-md"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-lg">
                    <MoveHorizontalIcon className="h-4 w-4" />
                  </div>
                </div>

                {/* Accessible interactive range slider overlay */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={position}
                  onChange={(e) => setPosition(Number(e.target.value))}
                  aria-label="Compare AC evaporator coil before and after cleaning"
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
