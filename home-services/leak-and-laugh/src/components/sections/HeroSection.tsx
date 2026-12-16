"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BathroomWrenchLineIcon,
  CheckIcon,
  CloseIcon,
  ExcavationLineIcon,
  PlumbingPipeLineIcon,
} from "@/components/Icons";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { HERO_SERVICE_SCOPES, HERO_SERVICE_TILES, SITE } from "@/data/site";

const TILE_ICONS = {
  plumbing: PlumbingPipeLineIcon,
  remodeling: BathroomWrenchLineIcon,
  excavation: ExcavationLineIcon,
} as const;

const TILE_BG = {
  medium: "bg-[var(--bg-slate-tile-1)]",
  light: "bg-[var(--bg-slate-tile-2)]",
  warm: "bg-[var(--bg-slate-tile-3)]",
} as const;

export function HeroSection() {
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const selectedScope = selectedTileId
    ? HERO_SERVICE_SCOPES[selectedTileId]
    : null;

  const headlineWords = SITE.heroHeadline.split(" ");

  return (
    <section aria-label="Plumbing services hero">
      {/* Full-Width Backdrop Hero with Cursor Spotlight */}
      <SpotlightSurface className="bg-[#2d3238]">
        <img
          src="/images/hero-kitchen.jpg"
          alt="Clean modern kitchen sink and chrome plumbing fixture"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#1c2126]/85 via-[#1c2126]/65 to-[#1c2126]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-xl">
            <p className="animate-hero-word text-xs font-bold tracking-[0.16em] text-white/90 uppercase">
              {SITE.eyebrow}
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase drop-shadow-sm sm:text-5xl">
              {headlineWords.map((word, idx) => (
                <span
                  key={word}
                  style={{ animationDelay: `${idx * 110}ms` }}
                  className="animate-hero-word mr-3 inline-block"
                >
                  {word}
                </span>
              ))}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
              {SITE.heroSubheadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-xs bg-[#1e2227] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-black"
              >
                PLUMBING SERVICES
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xs bg-[var(--brand-accent)] px-6 py-3 text-xs font-bold tracking-wider text-[var(--brand-accent-text)] uppercase shadow-sm transition hover:bg-[var(--brand-accent-hover)]"
              >
                GET A FREE ESTIMATE
              </Link>
            </div>
          </div>
        </div>
      </SpotlightSurface>

      {/* 3-Column Full-Bleed Interactive Service Strip */}
      <span id="excavation" className="sr-only" />
      <div id="services" className="grid grid-cols-1 md:grid-cols-3">
        {HERO_SERVICE_TILES.map((tile) => {
          const Icon = TILE_ICONS[tile.id as keyof typeof TILE_ICONS];
          const isSelected = selectedTileId === tile.id;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() =>
                setSelectedTileId((prev) => (prev === tile.id ? null : tile.id))
              }
              aria-expanded={isSelected}
              className={`group flex flex-col items-center justify-center px-6 py-10 text-center text-white transition hover:brightness-110 ${TILE_BG[tile.tone]} ${
                isSelected ? "ring-2 ring-inset ring-[var(--brand-accent)]" : ""
              }`}
            >
              <div className="relative flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute h-20 w-20 rounded-full border border-white/0 transition-all duration-500 group-hover:scale-125 group-hover:border-white/30"
                />
                <Icon className="h-14 w-14 text-white/95 transition-transform duration-300 group-hover:-translate-y-1" />
              </div>
              <span className="mt-3 text-xs font-bold tracking-[0.14em] uppercase">
                {tile.title}
              </span>
              <span className="mt-1.5 max-w-xs text-xs text-white/75">
                {tile.description}
              </span>
              <span className="mt-3 text-[10px] font-bold tracking-widest text-[var(--brand-accent)] uppercase">
                {isSelected ? "Hide Details" : "See What's Included"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Expandable "What's Included" Scope Drawer */}
      {selectedScope && (
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-7">
          <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-extrabold tracking-[0.14em] text-[var(--brand-primary)] uppercase">
                  What’s Included • {selectedScope.turnaround}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedTileId(null)}
                  aria-label="Close service details"
                  className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--card-bg)] md:hidden"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                {selectedScope.title}
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {selectedScope.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[var(--text-primary)]"
                  >
                    <CheckIcon className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/contact?service=${selectedScope.id}`}
                className="inline-flex items-center justify-center rounded-xs bg-[var(--brand-primary)] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-primary-hover)]"
              >
                Get Free Quote
              </Link>
              <button
                type="button"
                onClick={() => setSelectedTileId(null)}
                aria-label="Close service details"
                className="hidden rounded border border-[var(--border-subtle)] p-2.5 text-[var(--text-muted)] hover:bg-[var(--card-bg)] md:inline-flex"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
