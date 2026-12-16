"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function TeamSection() {
  const { teamSection } = siteConfig;
  const [index, setIndex] = useState(0);
  const member = teamSection.members[index];

  function prev() {
    setIndex(
      (i) => (i - 1 + teamSection.members.length) % teamSection.members.length
    );
  }

  function next() {
    setIndex((i) => (i + 1) % teamSection.members.length);
  }

  return (
    <section id="team" className="scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-primary-glow">
                {teamSection.tag}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {teamSection.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Every visit is handled by background-checked, EPA-certified
                in-house specialists.
              </p>

              <div className="mt-6 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous technician"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary/50"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next technician"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors hover:border-primary/50"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
                <span className="ml-2 font-mono text-xs text-muted-foreground">
                  0{index + 1} / 0{teamSection.members.length}
                </span>
              </div>
            </div>

            <div className="grid items-center gap-6 rounded-xl border border-border bg-background/85 p-6 sm:grid-cols-12 sm:p-7 lg:col-span-7">
              <div className="relative aspect-[5/6] overflow-hidden rounded-xl border border-border bg-surface sm:col-span-5">
                <Image
                  src={member.imageSrc}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-7">
                <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  {member.experience}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-primary-glow">
                  {member.role}
                </p>

                <p className="mt-4 text-sm leading-6 text-foreground/90">
                  &ldquo;{member.quote}&rdquo;
                </p>
                <p className="mt-4 font-mono text-xs text-muted-foreground">
                  Specialty: {member.specialty}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
