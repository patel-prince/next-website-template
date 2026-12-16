"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ProcessDialSection() {
  const { processSection } = siteConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = processSection.steps[activeIndex];

  return (
    <section
      id="process"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-72 max-w-xl -translate-y-1/2 rounded-full bg-primary/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface/90 px-6 py-12 text-center sm:px-10 sm:py-16">
            <p className="font-mono text-xs text-muted-foreground">
              {processSection.tag}
            </p>
            <h2 className="mx-auto mt-2 max-w-md text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {processSection.title}
            </h2>

            {/* Interactive 4-point dial */}
            <div className="mx-auto mt-10 flex max-w-md flex-col items-center">
              <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-dashed border-border bg-background/80 p-8 sm:h-80 sm:w-80">
                <div className="text-center">
                  <span className="font-mono text-xs font-semibold text-primary-glow">
                    STEP {current.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                    {current.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {processSection.steps.map((step, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-semibold transition-all ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {step.number}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
