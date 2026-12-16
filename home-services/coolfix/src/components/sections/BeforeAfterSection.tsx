"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function BeforeAfterSection() {
  const { beforeAfterSection } = siteConfig;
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
      id="restoration"
      className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-10 rounded-2xl border border-border bg-surface/90 p-6 sm:p-10 lg:grid-cols-12">
            {/* Left copy & metrics */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-muted-foreground">
                {beforeAfterSection.tag}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {beforeAfterSection.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {beforeAfterSection.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6">
                {beforeAfterSection.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-border bg-background/70 p-3.5"
                  >
                    <dd className="font-mono text-lg font-semibold text-primary-glow">
                      {metric.value}
                    </dd>
                    <dt className="mt-0.5 text-xs text-muted-foreground">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>

              {/* Quick compare presets */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {[
                  { label: "Before", value: 15 },
                  { label: "50 / 50", value: 50 },
                  { label: "After", value: 85 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                      Math.abs(position - preset.value) <= 6
                        ? "border-primary bg-primary/15 text-foreground"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right interactive Before/After drag slider */}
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
                className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-xl border border-border bg-background select-none touch-none"
              >
                {/* Base layer: After (Clean) */}
                <Image
                  src={beforeAfterSection.afterImage}
                  alt={beforeAfterSection.afterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="pointer-events-none object-cover"
                />

                {/* Top clipped layer: Before (Dirty) */}
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={beforeAfterSection.beforeImage}
                    alt={beforeAfterSection.beforeAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>

                {/* Badges */}
                <span className="pointer-events-none absolute top-3 left-3 rounded-md border border-white/15 bg-background/85 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-foreground uppercase backdrop-blur-xs">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-md border border-primary/40 bg-primary/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-primary-foreground uppercase backdrop-blur-xs">
                  After
                </span>

                {/* Vertical divider & drag handle */}
                <div
                  style={{ left: `${position}%` }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
                >
                  <div className="h-full w-0.5 bg-primary-glow shadow-[0_0_12px_rgba(255,123,75,0.9)]" />
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary-glow bg-background/95 text-foreground shadow-lg">
                    <ChevronLeftIcon className="h-3.5 w-3.5 text-primary-glow" />
                    <ChevronRightIcon className="h-3.5 w-3.5 text-primary-glow" />
                  </div>
                </div>

                {/* Accessible keyboard range overlay */}
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={position}
                  aria-label="Compare before and after coil cleaning"
                  onChange={(e) => setPosition(Number(e.target.value))}
                  className="sr-only"
                />
              </div>

              <p className="mt-2.5 text-center font-mono text-[11px] text-muted-foreground">
                Drag slider or use arrow keys to compare coil restoration
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
