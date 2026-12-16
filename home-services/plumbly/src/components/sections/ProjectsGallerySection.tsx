"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function ProjectsGallerySection() {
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
    <section
      id="projects"
      className="scroll-mt-24 bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-olive uppercase">
                Recent Neighborhood Projects
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
                Before &amp; After Drain Clearing
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Slide to compare a grease-blocked kitchen main line against a
                cleanly cleared Plumbly pipe restoration.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "Before", value: 15 },
                  { label: "50 / 50", value: 50 },
                  { label: "After", value: 85 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                      Math.abs(position - preset.value) <= 6
                        ? "border-olive bg-olive text-olive-foreground"
                        : "border-border bg-surface-soft text-foreground hover:border-olive"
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
                className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-border bg-surface-soft select-none touch-none"
              >
                <Image
                  src="/images/after-pipe.svg"
                  alt="Clean cleared pipe after Plumbly service"
                  fill
                  className="pointer-events-none object-cover"
                />
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src="/images/before-pipe.svg"
                    alt="Clogged pipe before Plumbly drain clearing"
                    fill
                    className="object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-surface/90 px-3 py-1 font-mono text-[10px] font-bold text-foreground uppercase shadow-xs">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-olive px-3 py-1 font-mono text-[10px] font-bold text-olive-foreground uppercase shadow-xs">
                  After
                </span>

                <div
                  style={{ left: `${position}%` }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
                >
                  <div className="h-full w-0.5 bg-olive" />
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-olive bg-surface text-olive shadow-md">
                    <ChevronLeftIcon className="h-3.5 w-3.5" />
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={position}
                  aria-label="Compare before and after drain clearing"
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
