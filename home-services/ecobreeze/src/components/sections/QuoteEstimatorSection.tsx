"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRightIcon,
  CalculatorIcon,
  ClockIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";
import { AC_UNIT_TYPES, calculateQuote, type AcUnitTypeId } from "@/lib/quote";

export function QuoteEstimatorSection() {
  const [packageId, setPackageId] = useState("deep-eco");
  const [unitType, setUnitType] = useState<AcUnitTypeId>("split");
  const [units, setUnits] = useState(2);

  const estimate = calculateQuote({ packageId, unitType, units });

  return (
    <section
      id="estimator"
      className="scroll-mt-28 bg-muted/45 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-10 lg:grid-cols-12">
            {/* Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                  <CalculatorIcon className="h-3.5 w-3.5" />
                  <span>Instant Quote Estimator</span>
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Calculate your service price in seconds
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Save 10% automatically when cleaning 2 or more units with
                  Essential Clean or Deep Eco Sanitize.
                </p>
              </div>

              {/* Package selector */}
              <div>
                <span className="block text-xs font-semibold text-foreground">
                  1. Select Package
                </span>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {siteConfig.packagesSection.packages.map((pkg) => {
                    const active = pkg.id === packageId;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setPackageId(pkg.id)}
                        className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          active
                            ? "border-primary bg-mint-soft ring-1 ring-primary"
                            : "border-border bg-background hover:bg-muted"
                        }`}
                      >
                        <div className="text-xs font-bold text-foreground">
                          {pkg.name}
                        </div>
                        <div className="mt-0.5 text-[11px] text-muted-foreground">
                          From ${pkg.price}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Unit type & quantity */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-foreground">
                    2. AC Unit Type
                  </span>
                  <div className="mt-2 flex flex-col gap-2">
                    {AC_UNIT_TYPES.map((type) => {
                      const active = type.id === unitType;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setUnitType(type.id)}
                          className={`flex items-center justify-between rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? "border-primary bg-mint-soft font-semibold text-foreground"
                              : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <span>{type.label}</span>
                          <span>
                            {type.deltaPerUnit === 0
                              ? "Standard"
                              : type.deltaPerUnit > 0
                                ? `+$${type.deltaPerUnit}/unit`
                                : `-$${Math.abs(type.deltaPerUnit)}/unit`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-foreground">
                    3. Number of Units
                  </span>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-border bg-background p-2.5">
                    <button
                      type="button"
                      onClick={() => setUnits((u) => Math.max(1, u - 1))}
                      aria-label="Decrease number of AC units"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                      disabled={units <= 1}
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                    <div className="flex-1 text-center">
                      <span className="text-xl font-bold text-foreground">
                        {units}
                      </span>
                      <span className="ml-1.5 text-xs text-muted-foreground">
                        {units === 1 ? "unit" : "units"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUnits((u) => Math.min(12, u + 1))}
                      aria-label="Increase number of AC units"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                      disabled={units >= 12}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <ClockIcon className="h-3.5 w-3.5 text-primary" />
                    <span>
                      Estimated visit time: ~{estimate.estimatedMinutes} mins
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Summary card */}
            <div className="flex flex-col justify-between rounded-2xl border border-primary/20 bg-mint-soft p-6 sm:p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Estimated Quote
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    ${estimate.total}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    flat-rate estimate
                  </span>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-border pt-4 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Package</dt>
                    <dd className="font-semibold text-foreground">
                      {estimate.packageName}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Equipment</dt>
                    <dd className="font-semibold text-foreground">
                      {estimate.units} × {estimate.unitTypeLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-semibold text-foreground">
                      ${estimate.subtotal}
                    </dd>
                  </div>
                  {estimate.discount > 0 && (
                    <div className="flex justify-between text-primary">
                      <dt className="font-medium">Multi-unit discount (10%)</dt>
                      <dd className="font-bold">-${estimate.discount}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="mt-6">
                <Link
                  href={`/contact?package=${estimate.packageId}&units=${estimate.units}&type=${estimate.unitType}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:scale-95 sm:text-sm"
                >
                  <span>Book This Estimate</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                  No upfront payment required. Pay after service completion.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
