"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";

export function BeforeAfterPipeSection() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, Math.round(pct))));
  };

  return (
    <section className="border-b border-border bg-background px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-8 rounded-sm border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="animate-tracking-settle font-mono text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                DRAIN &amp; PIPE RESTORATION
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                <MaskedWords text="See The Hydro-Jet Difference" />
              </h2>
              <p className="mt-3 text-xs leading-6 text-muted-foreground sm:text-sm">
                Years of grease, mineral scale, and tree roots choke flow and
                spike pressure. Slide to compare a restricted pipe against our
                4,000 PSI hydro-jet and relining restoration.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5">
                <div className="rounded-sm border border-border bg-background p-3.5">
                  <dd className="font-mono text-lg font-bold text-primary">
                    +42%
                  </dd>
                  <dt className="mt-0.5 text-[11px] text-muted-foreground">
                    Flow Rate Restored
                  </dt>
                </div>
                <div className="rounded-sm border border-border bg-background p-3.5">
                  <dd className="font-mono text-lg font-bold text-foreground">
                    4,000 PSI
                  </dd>
                  <dt className="mt-0.5 text-[11px] text-muted-foreground">
                    Zero-Dig Clearing
                  </dt>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "BEFORE", value: 15 },
                  { label: "50 / 50", value: 50 },
                  { label: "AFTER", value: 85 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`rounded-sm border px-3 py-1.5 font-mono text-[10px] font-bold transition-colors ${
                      Math.abs(position - preset.value) <= 6
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                ref={containerRef}
                onPointerDown={(e) => {
                  setDragging(true);
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!dragging) return;
                  updateFromClientX(e.clientX);
                }}
                onPointerUp={() => setDragging(false)}
                onPointerCancel={() => setDragging(false)}
                className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-sm border border-border bg-[#0f0e0d] select-none touch-none"
              >
                <Image
                  src="/images/after-pipe.svg"
                  alt="Clean restored pipe interior after BLUETAP hydro-jetting"
                  fill
                  className="pointer-events-none object-cover"
                />
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src="/images/before-pipe.svg"
                    alt="Clogged and scaled pipe interior before BLUETAP service"
                    fill
                    className="object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute top-3 left-3 rounded-sm border border-border bg-background/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-foreground uppercase">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-sm bg-primary px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-primary-foreground uppercase">
                  After
                </span>

                <div
                  style={{ left: `${position}%` }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
                >
                  <div className="h-full w-0.5 bg-primary" />
                  <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-primary bg-background text-primary shadow-lg">
                    <ChevronLeftIcon className="h-3.5 w-3.5" />
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={position}
                  aria-label="Compare before and after pipe restoration"
                  onChange={(e) => setPosition(Number(e.target.value))}
                  className="sr-only"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
