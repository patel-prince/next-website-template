"use client";

import Link from "next/link";
import { useState } from "react";
import {
  GridActionIcon,
  ShieldAlertIcon,
  WrenchIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function FaultLookupSection() {
  const { faultLookupSection } = siteConfig;
  const [selectedCode, setSelectedCode] = useState(
    faultLookupSection.faults[0].code
  );
  const current =
    faultLookupSection.faults.find((f) => f.code === selectedCode) ??
    faultLookupSection.faults[0];

  return (
    <section
      id="diagnostics"
      className="scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-primary-glow">
                {faultLookupSection.tag}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {faultLookupSection.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {faultLookupSection.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {faultLookupSection.faults.map((fault) => {
                  const active = fault.code === selectedCode;
                  return (
                    <button
                      key={fault.code}
                      type="button"
                      onClick={() => setSelectedCode(fault.code)}
                      className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {fault.code}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border bg-background/85 p-6 sm:p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-primary/40 bg-primary/15 font-mono text-xs font-bold text-primary-glow">
                      {current.code}
                    </span>
                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                      {current.symptom}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                      current.severity === "Urgent"
                        ? "bg-primary/20 text-primary-glow"
                        : "bg-surface-elevated text-muted-foreground"
                    }`}
                  >
                    <ShieldAlertIcon className="h-3.5 w-3.5" />
                    {current.severity}
                  </span>
                </div>

                <div className="mt-5 space-y-3 border-t border-border pt-4 text-xs sm:text-sm">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Likely Cause
                    </span>
                    <p className="mt-1 leading-6 text-foreground/90">
                      {current.cause}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      Recommended Action
                    </span>
                    <p className="mt-1 flex items-start gap-2 leading-6 text-muted-foreground">
                      <WrenchIcon className="mt-1 h-4 w-4 shrink-0 text-primary-glow" />
                      <span>{current.action}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs text-muted-foreground">
                  Diagnostic fee credited toward approved same-visit repairs.
                </span>
                <Link
                  href="/contact?service=diagnostic"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <GridActionIcon className="h-3.5 w-3.5" />
                  <span>Book $99 Diagnostic</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
