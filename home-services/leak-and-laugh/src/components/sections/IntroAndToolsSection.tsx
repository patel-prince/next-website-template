"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { INTRO_SECTION } from "@/data/site";

export function IntroAndToolsSection() {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const handleScroll = () => {
      const el = bannerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const delta = (rect.top + rect.height / 2 - viewportCenter) * 0.04;
      setOffsetY(Math.max(-14, Math.min(14, delta)));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="about"
      className="bg-[var(--bg-page)] pt-14"
      aria-labelledby="intro-heading"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <h2
            id="intro-heading"
            className="text-base font-extrabold tracking-[0.12em] text-[var(--brand-primary)] uppercase sm:text-lg"
          >
            {INTRO_SECTION.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
            {INTRO_SECTION.body}
          </p>
        </Reveal>
      </div>

      {/* Full-Width Horizontal Plumbing Tools Showcase with Subtle Scroll Parallax */}
      <div
        ref={bannerRef}
        className="mt-12 overflow-hidden border-y border-[var(--border-subtle)] bg-[#F3F3F3]"
      >
        <img
          src="/images/tools-strip.jpg"
          alt="Plumbing wrenches, braided supply hose, pliers, brass fitting, and chrome P-trap"
          style={{ transform: `translateY(${offsetY}px)` }}
          className="mx-auto h-52 w-full max-w-6xl object-contain transition-transform duration-150 ease-out sm:h-64 md:h-72"
        />
      </div>
    </section>
  );
}
