"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function GalleryBeforeAfterSection() {
  const { gallerySection } = siteConfig;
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
      id="gallery"
      className="scroll-mt-28 bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-8 rounded-none border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="animate-tracking-settle font-mono text-xs font-semibold tracking-widest text-primary uppercase">
                {gallerySection.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground uppercase">
                <MaskedWords text={gallerySection.title} />
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {gallerySection.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { label: "BEFORE", value: 15 },
                  { label: "50 / 50", value: 50 },
                  { label: "AFTER", value: 85 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setPosition(preset.value)}
                    className={`rounded-none border px-3.5 py-2 font-mono text-xs font-bold transition-colors ${
                      Math.abs(position - preset.value) <= 6
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary"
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
                className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden rounded-none border border-border bg-background select-none touch-none"
              >
                <Image
                  src={gallerySection.afterImage}
                  alt={gallerySection.afterAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="pointer-events-none object-cover"
                />
                <div
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                  className="pointer-events-none absolute inset-0"
                >
                  <Image
                    src={gallerySection.beforeImage}
                    alt={gallerySection.beforeAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute top-3 left-3 rounded-none bg-navy px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-navy-foreground uppercase">
                  Before
                </span>
                <span className="pointer-events-none absolute top-3 right-3 rounded-none bg-primary px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-primary-foreground uppercase">
                  After
                </span>

                <div
                  style={{ left: `${position}%` }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
                >
                  <div className="h-full w-0.5 bg-primary" />
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-none border border-primary bg-background text-primary shadow-md">
                    <ChevronLeftIcon className="h-3.5 w-3.5" />
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </div>
                </div>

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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
