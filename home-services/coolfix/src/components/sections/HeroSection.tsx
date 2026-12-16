"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChatIcon,
  FanIcon,
  GridActionIcon,
  SnowflakeIcon,
  WindIcon,
} from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { hero } = siteConfig;
  const [activeCallout, setActiveCallout] = useState(hero.callouts[2].id);
  const selectedCallout =
    hero.callouts.find((c) => c.id === activeCallout) ?? hero.callouts[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-12 pb-16 sm:pt-16 sm:pb-20">
      {/* Warm ember radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="animate-fade-up font-mono text-xs font-medium tracking-wider text-muted-foreground">
            {hero.eyebrow}
          </p>
          <h1 className="animate-fade-up-1 mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
        </div>

        {/* Centerpiece Digital Inverter AC Unit + Interactive Callouts */}
        <div className="animate-fade-up-2 relative mx-auto mt-10 max-w-3xl">
          <div className="relative mx-auto max-w-xl rounded-3xl border border-primary/40 bg-gradient-to-b from-[#f8f8f8] to-[#dcdcdc] p-3.5 text-[#141414] shadow-[0_24px_70px_rgba(217,78,26,0.22)]">
            {/* Dark LED display panel */}
            <div className="flex items-center justify-between rounded-2xl border border-primary/50 bg-[#101010] px-6 py-6 text-foreground sm:px-9 sm:py-7">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
                  24
                </span>
                <span className="font-mono text-sm text-muted-foreground">
                  &deg;C
                </span>
              </div>

              <div className="h-10 w-px bg-border" />

              <div className="space-y-1.5 font-mono text-[11px] sm:text-xs">
                <div className="flex items-center gap-2 text-foreground">
                  <SnowflakeIcon className="h-3.5 w-3.5 text-primary-glow" />
                  <span>COOLING</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FanIcon className="h-3.5 w-3.5 text-primary-glow" />
                  <span>AUTO</span>
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <WindIcon className="h-3.5 w-3.5" />
                  <span>PM 2.5 GOOD</span>
                </div>
              </div>
            </div>

            {/* Louver vent */}
            <div className="mt-2.5 flex h-4 items-center justify-center rounded-b-xl bg-[#181818] px-4">
              <div className="h-0.5 w-full rounded-full bg-neutral-700" />
            </div>
          </div>

          {/* Animated cool airflow glow */}
          <div
            aria-hidden="true"
            className="animate-cool-air pointer-events-none mx-auto -mt-1 h-12 w-3/4 bg-gradient-to-b from-white/15 to-transparent blur-xl"
          />

          {/* Interactive diagnostic callouts */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
            {hero.callouts.map((callout) => {
              const active = callout.id === activeCallout;
              return (
                <button
                  key={callout.id}
                  type="button"
                  onClick={() => setActiveCallout(callout.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "border-primary bg-primary/15 text-foreground shadow-xs"
                      : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {callout.label}
                </button>
              );
            })}
          </div>
          <p className="mx-auto mt-3 max-w-lg text-center text-xs text-muted-foreground">
            <span className="font-semibold text-primary-glow">
              {selectedCallout.label}:
            </span>{" "}
            {selectedCallout.detail}
          </p>
        </div>

        {/* Bottom hero bar: Metrics left, copy + CTAs right */}
        <div className="mt-12 grid items-end gap-8 border-t border-border/80 pt-8 md:grid-cols-2">
          <dl className="grid grid-cols-2 gap-6">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs leading-5 text-muted-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="flex flex-col items-start md:items-end md:text-right">
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              {hero.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-xs font-semibold text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:scale-95"
              >
                <GridActionIcon className="h-3.5 w-3.5" />
                <span>{hero.primaryCta.label}</span>
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50"
              >
                <ChatIcon className="h-3.5 w-3.5 text-primary-glow" />
                <span>{hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
