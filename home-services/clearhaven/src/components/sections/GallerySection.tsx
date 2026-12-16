"use client";

import { useState } from "react";
import { DroneIcon, ShieldCheckIcon, StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { GALLERY_CATEGORIES, GALLERY_PROJECTS } from "@/data/site";

export function GallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("ALL");

  const filtered =
    activeCategory === "ALL"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="gallery"
      className="bg-[var(--bg-page)] pt-14 pb-16"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
              Completed Installations
            </p>
            <h2
              id="gallery-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              Recent Roofing Projects
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-6 border-b border-[var(--border-subtle)] pb-2">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border-b-2 pb-2 text-xs font-bold tracking-widest uppercase transition ${
                    isActive
                      ? "border-[var(--brand-accent)] text-[var(--brand-ink)]"
                      : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 4-Column Roofing Photo Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="card-sheen group rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2.5 right-2.5 rounded-xs bg-black/75 px-2 py-0.5 text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                  {project.warranty}
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {project.location} • {project.spec}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Trust Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 text-xs font-semibold text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <ShieldCheckIcon className="h-4 w-4 text-[var(--brand-ink)]" />
            <span>Licensed & Insured</span>
          </span>
          <span className="flex items-center gap-2">
            <StarIcon className="h-4 w-4 text-[var(--brand-ink)]" />
            <span>5-Star Rated</span>
          </span>
          <span className="flex items-center gap-2">
            <DroneIcon className="h-4 w-4 text-[var(--brand-ink)]" />
            <span>Free Drone Inspections</span>
          </span>
        </div>
      </div>
    </section>
  );
}
