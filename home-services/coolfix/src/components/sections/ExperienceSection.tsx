"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CpuIcon,
  WrenchIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ExperienceSection() {
  const { experienceSection } = siteConfig;
  const slides = experienceSection.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (paused || prefersReducedMotion || slides.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  function prevSlide() {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }

  function nextSlide() {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }

  const current = slides[activeIndex];

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-surface/40 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-primary-glow">
                {experienceSection.tag}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {experienceSection.title}
              </h2>
            </div>
            <p className="text-sm leading-6 text-muted-foreground lg:col-span-5">
              {experienceSection.description}
            </p>
          </div>

          {/* Multi-image interactive slider */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              {slides.map((slide, idx) => (
                <div
                  key={slide.imageSrc}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1152px) 100vw, 1152px"
                    className="object-cover"
                  />
                </div>
              ))}

              {/* Bottom gradient & caption bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-4 sm:p-6">
                <div>
                  <span className="inline-block rounded-full border border-primary/40 bg-background/80 px-3 py-1 font-mono text-[11px] font-semibold text-primary-glow backdrop-blur-xs">
                    {current.tag}
                  </span>
                  <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
                    {current.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="mr-2 flex items-center gap-1.5">
                    {slides.map((slide, idx) => (
                      <button
                        key={slide.imageSrc}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View slide ${idx + 1}: ${slide.tag}`}
                        aria-pressed={idx === activeIndex}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeIndex
                            ? "w-6 bg-primary"
                            : "w-2 bg-foreground/35 hover:bg-foreground/65"
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous field photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/85 text-foreground backdrop-blur-xs transition-colors hover:border-primary/60"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next field photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background/85 text-foreground backdrop-blur-xs transition-colors hover:border-primary/60"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {experienceSection.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-primary/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-primary-glow transition-transform duration-300 group-hover:scale-110">
                  {idx === 0 ? (
                    <CpuIcon className="h-5 w-5" />
                  ) : (
                    <WrenchIcon className="h-5 w-5" />
                  )}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
