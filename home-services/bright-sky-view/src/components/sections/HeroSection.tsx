"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon } from "@/components/Icons";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { SITE } from "@/data/site";

export function HeroSection() {
  const [parallaxX, setParallaxX] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const shift = Math.min(48, window.scrollY * 0.08);
      setParallaxX(shift);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section aria-label="Bright Sky View roofing hero">
      <SpotlightSurface className="relative bg-[var(--bg-page)] pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Right-Side Editorial Roofer Photo */}
        <div className="pointer-events-none relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="pointer-events-auto relative z-20 lg:col-span-5">
              <p className="animate-hero-word text-[11px] font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                {SITE.serviceAreaLabel}
              </p>

              <h1 className="mt-2 leading-[0.88]">
                <span className="animate-hero-word block font-display text-6xl font-bold tracking-tight text-[var(--text-primary)] uppercase sm:text-8xl">
                  {SITE.heroHeadlineTop}
                </span>
                <span
                  style={{ animationDelay: "120ms" }}
                  className="animate-hero-word mt-1 block font-serif text-4xl italic text-[var(--text-primary)] sm:text-6xl"
                >
                  {SITE.heroHeadlineItalic}
                </span>
              </h1>

              <p
                style={{ animationDelay: "200ms" }}
                className="animate-hero-word mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-muted)]"
              >
                {SITE.heroSubheadline}
              </p>

              <div
                style={{ animationDelay: "280ms" }}
                className="animate-hero-word mt-6"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 bg-[var(--brand-accent)] px-6 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--brand-accent-hover)]"
                >
                  <span>GET A QUOTE</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Roofer Image with Soft Limestone Edge Blend */}
            <div className="relative z-10 lg:col-span-7">
              <div className="relative aspect-[16/11] overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-md">
                <img
                  src="/images/hero-roofer.jpg"
                  alt="Roofer installing natural slate roof tiles on scaffolding"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-page)]/80 to-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Giant Editorial Watermark Typography with Scroll Parallax */}
        <div
          aria-hidden="true"
          style={{ transform: `translateX(-${parallaxX}px)` }}
          className="pointer-events-none relative z-0 -mt-8 overflow-hidden select-none sm:-mt-14"
        >
          <p className="text-center font-display text-[22vw] leading-[0.82] font-bold tracking-tight text-[var(--watermark)] uppercase sm:text-[185px]">
            {SITE.watermarkHero}
          </p>
        </div>
      </SpotlightSurface>
    </section>
  );
}
