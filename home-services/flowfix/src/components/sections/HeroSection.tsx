"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRightIcon,
  CalendarIcon,
  GaugeIcon,
  PhoneIcon,
  ShieldAlertIcon,
} from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { hero, diagnosticModes } = siteConfig;
  const [activeId, setActiveId] = useState(diagnosticModes[0].id);
  const current =
    diagnosticModes.find((m) => m.id === activeId) ?? diagnosticModes[0];

  const gaugeWidth = Math.min(100, Math.round((current.psi / 75) * 100));

  return (
    <section className="border-b border-border bg-surface pt-10 pb-14 sm:pt-14 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left editorial hero */}
          <div className="lg:col-span-6">
            <p className="animate-fade-up font-mono text-xs font-semibold tracking-wider text-primary uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="animate-fade-up-1 mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {hero.title}
            </h1>
            <p className="animate-fade-up-2 mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <CalendarIcon className="h-4 w-4" />
                <span>{hero.primaryCta.label}</span>
              </Link>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-5 text-xs font-semibold text-foreground transition-colors hover:border-primary"
              >
                <PhoneIcon className="h-4 w-4 text-accent" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
              {hero.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {stat.value}
                  </dd>
                  <dt className="mt-0.5 text-[11px] leading-4 text-muted-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Right interactive Pipe Pressure & Leak Diagnostic Console */}
          <div id="diagnostics" className="scroll-mt-28 lg:col-span-6">
            <div className="rounded-lg border border-border bg-navy p-5 text-navy-foreground shadow-lg sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <GaugeIcon className="h-4 w-4 text-teal-300" />
                  <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                    Live Water Line Diagnostic
                  </span>
                </div>
                <span
                  className={`rounded-md px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    current.severity === "Urgent"
                      ? "bg-accent text-white"
                      : current.severity === "Moderate"
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-teal-500/20 text-teal-300"
                  }`}
                >
                  {current.status}
                </span>
              </div>

              {/* Mode selector pills */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {diagnosticModes.map((mode) => {
                  const selected = mode.id === activeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveId(mode.id)}
                      aria-pressed={selected}
                      className={`rounded-md border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors ${
                        selected
                          ? "border-teal-400 bg-white/15 text-white"
                          : "border-white/10 bg-white/5 text-white/75 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              {/* PSI Pressure Bar */}
              <div className="mt-5 rounded-md border border-white/10 bg-black/25 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-white/70">
                    Static Line Pressure
                  </span>
                  <span className="font-mono text-2xl font-bold text-white">
                    {current.psi}{" "}
                    <span className="text-xs font-normal text-white/65">
                      PSI
                    </span>
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{ width: `${gaugeWidth}%` }}
                    className={`h-full transition-all duration-500 ${
                      current.severity === "Urgent"
                        ? "bg-accent"
                        : "bg-teal-400"
                    }`}
                  />
                </div>
              </div>

              {/* Diagnostic finding & action */}
              <div className="mt-4 space-y-2.5 text-xs">
                <p className="leading-5 text-white/85">
                  <span className="font-semibold text-white">Finding: </span>
                  {current.finding}
                </p>
                <p className="flex items-start gap-2 leading-5 text-teal-200">
                  <ShieldAlertIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{current.action}</span>
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-[11px] text-white/65">
                  {current.severity === "Urgent"
                    ? "45-min priority dispatch"
                    : "Same-day scheduling"}
                </span>
                <Link
                  href={`/contact?service=${current.serviceId}&urgency=${current.severity === "Urgent" ? "emergency" : "scheduled"}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <span>Dispatch For This</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
