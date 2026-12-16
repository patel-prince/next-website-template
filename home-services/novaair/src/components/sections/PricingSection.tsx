"use client";

import Link from "next/link";
import { useState } from "react";
import { CornerBrackets } from "@/components/CornerBrackets";
import { CheckIcon } from "@/components/Icons";
import { AnimatedCounter, MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function PricingSection() {
  const { pricingSection } = siteConfig;
  const [unitCount, setUnitCount] = useState<1 | 2 | 3>(1);
  const payPerVisitTotal = unitCount * 3 * 119;
  const amcTotal = unitCount === 1 ? 249 : unitCount === 2 ? 449 : 629;
  const annualSavings = payPerVisitTotal - amcTotal;

  return (
    <section
      id="prices"
      className="scroll-mt-28 border-t border-border bg-surface px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="animate-tracking-settle font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            {pricingSection.eyebrow}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            <MaskedWords text={pricingSection.title} />
          </h2>
        </Reveal>

        {/* Interactive AMC Savings Toggle */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-none border border-border bg-background p-4 sm:flex-row sm:px-6">
          <div>
            <p className="font-mono text-[11px] font-bold tracking-wider text-primary uppercase">
              AMC Annual Savings Calculator
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              3 seasonal cleanings per year vs. pay-per-visit: save{" "}
              <span className="font-mono font-bold text-foreground">
                ${annualSavings}/yr
              </span>{" "}
              with AMC (${amcTotal} vs. ${payPerVisitTotal}).
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {([1, 2, 3] as const).map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setUnitCount(count)}
                aria-pressed={unitCount === count}
                className={`rounded-none border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                  unitCount === count
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-surface text-foreground hover:border-primary"
                }`}
              >
                {count === 3
                  ? "3+ Units"
                  : `${count} Unit${count > 1 ? "s" : ""}`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pricingSection.plans.map((plan, index) => (
            <Reveal key={plan.id} delayMs={index * 90}>
              <div
                className={`group relative flex h-full flex-col justify-between rounded-none border p-6 transition-all duration-200 hover:-translate-y-1 ${
                  plan.popular
                    ? "border-primary bg-background shadow-md ring-1 ring-primary"
                    : "border-border bg-background"
                }`}
              >
                <CornerBrackets />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-foreground">
                      {plan.name}
                    </h3>
                    {plan.popular && (
                      <span className="rounded-none bg-primary px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary-foreground uppercase">
                        Most Booked
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {plan.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5 border-y border-border py-4">
                    <span className="text-3xl font-extrabold tracking-tight text-foreground">
                      <AnimatedCounter prefix="$" target={plan.price} />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      / {plan.unit}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-foreground"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${plan.id}`}
                  className={`mt-6 inline-flex h-11 items-center justify-center rounded-none text-xs font-bold tracking-wider transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-border bg-surface text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
