"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ProcessDialSection() {
  const { processSection } = siteConfig;
  const steps = processSection.steps;
  const [stepCount, setStepCount] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeIndex = stepCount % steps.length;
  const stepAngle = 360 / steps.length;

  const handleSelectStep = (idx: number) => {
    const delta = (idx - activeIndex + steps.length) % steps.length;
    if (delta > 0) {
      setStepCount((prev) => prev + delta);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (paused || prefersReducedMotion || steps.length <= 1) return;

    const timer = window.setInterval(() => {
      setStepCount((prev) => prev + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [paused, steps.length]);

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

            {/* Interactive 4-point orbital dial */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
              className="mx-auto mt-10 flex max-w-md flex-col items-center"
            >
              <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-dashed border-border bg-background/80 p-8 sm:h-80 sm:w-80">
                {/* Rotating orbital arc indicator */}
                <div
                  aria-hidden="true"
                  style={{ transform: `rotate(${stepCount * stepAngle}deg)` }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-transparent border-t-primary transition-transform duration-700 ease-out"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary-glow shadow-[0_0_12px_rgba(255,123,75,0.9)]" />
                </div>

                {/* Vertical slide + blur-fade step content */}
                <div className="relative h-36 w-full overflow-hidden">
                  {steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={step.number}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-all duration-500 ease-out ${
                          isActive
                            ? "translate-y-0 opacity-100 blur-0"
                            : "pointer-events-none translate-y-4 opacity-0 blur-[2px]"
                        }`}
                      >
                        <span className="font-mono text-xs font-semibold text-primary-glow">
                          STEP {step.number}
                        </span>
                        <h3 className="mt-2 text-lg font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                          {step.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {steps.map((step, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-pressed={active}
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
