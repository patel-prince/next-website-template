"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CheckIcon,
  ClockIcon,
  DollarIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
  WrenchIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { siteConfig } from "@/data/site";

const systemModes = [
  {
    id: "main",
    label: "Main Line",
    subtitle: "Copper & PEX Supply",
    badge: "24/7 ON CALL",
    readout: "58 PSI",
    status: "BALANCED FLOW",
    metric1: { value: "$0", label: "Call-Out Fee" },
    metric2: { value: "30 min", label: "Avg. Response" },
    metric3: { value: "120+", label: "5-Star Reviews" },
    serviceId: "general",
  },
  {
    id: "hot-water",
    label: "Hot Water",
    subtitle: "Gas & Heat-Pump Systems",
    badge: "SAME-DAY",
    readout: "60°C",
    status: "OPTIMAL TEMP",
    metric1: { value: "54 PSI", label: "Line Pressure" },
    metric2: { value: "Same Day", label: "Unit Swap" },
    metric3: { value: "5-Yr", label: "Install Warranty" },
    serviceId: "hot-water",
  },
  {
    id: "drains",
    label: "Drainage",
    subtitle: "HD Camera & Hydro-Jet",
    badge: "30 MIN ETA",
    readout: "4,000 PSI",
    status: "JET READY",
    metric1: { value: "100%", label: "Flow Restored" },
    metric2: { value: "HD Scan", label: "No Digging" },
    metric3: { value: "1-Yr", label: "Clear Guarantee" },
    serviceId: "drains",
  },
] as const;

const shutoffSteps = [
  {
    step: "01",
    title: "Close Main Isolation Valve",
    detail:
      "Turn the main valve near your street meter clockwise (or lever perpendicular to the pipe).",
  },
  {
    step: "02",
    title: "Shut Off Hot Water Unit",
    detail:
      "Turn off the cold-inlet valve on your hot water system and isolate power if near water.",
  },
  {
    step: "03",
    title: "Drain Lowest Tap & Call Us",
    detail:
      "Open an outdoor garden tap to relieve pressure, then call 0412 579 872 for 30-min dispatch.",
  },
] as const;

const pillarDetails: Record<string, { heading: string; copy: string }> = {
  "24/7 EMERGENCY": {
    heading: "Round-the-Clock Rapid Dispatch",
    copy: "On-call master plumbers stationed across Metro Central, Glenorchy, and Kingston—30-minute average emergency arrival.",
  },
  "NO CALL OUT FEE": {
    heading: "$0 Call-Out During Standard Hours",
    copy: "We inspect your issue and provide a written fixed-price quote upfront before any work begins.",
  },
  "LICENSED & INSURED": {
    heading: "State Licensed (Lic. No. 1234567)",
    copy: "Backed by $5M public liability coverage and a 5-year workmanship guarantee on installations and repiping.",
  },
  "5 STAR RATED": {
    heading: "4.9 / 5 Across 120+ Local Reviews",
    copy: "Verified ratings from homeowners and property managers—spotless cleanups and punctual arrivals.",
  },
};

function PillarIcon({
  icon,
}: {
  icon: "clock" | "dollar" | "shield" | "star";
}) {
  if (icon === "clock") return <ClockIcon className="h-4 w-4" />;
  if (icon === "dollar") return <DollarIcon className="h-4 w-4" />;
  if (icon === "shield") return <ShieldCheckIcon className="h-4 w-4" />;
  return <StarIcon className="h-4 w-4" />;
}

export function HeroSection() {
  const { hero } = siteConfig;
  const [activeModeId, setActiveModeId] =
    useState<(typeof systemModes)[number]["id"]>("main");
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const [shutoffOpen, setShutoffOpen] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);
  const activeMode =
    systemModes.find((m) => m.id === activeModeId) ?? systemModes[0];

  const toggleStep = (step: string) => {
    setCheckedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  return (
    <section className="border-b border-border bg-background pt-10 pb-12 sm:pt-14 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left hero copy */}
          <div className="lg:col-span-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-wider text-foreground uppercase">
                2 Vans Active Nearby · Same-Day Slots Open
              </span>
            </div>

            <p className="animate-tracking-settle font-mono text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
              {hero.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground uppercase sm:text-5xl">
              <span className="block">
                <MaskedWords text={hero.headlineTop} immediate staggerMs={60} />
              </span>
              <span className="relative mt-1 inline-block text-primary">
                <MaskedWords
                  text={hero.headlineAccent}
                  immediate
                  delayMs={180}
                  staggerMs={65}
                />
                <span
                  aria-hidden="true"
                  className="animate-accent-sweep mt-1.5 block h-0.5 w-full bg-primary"
                />
              </span>
            </h1>
            <p className="animate-fade-up-2 mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={hero.primaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-primary px-5 font-mono text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>{hero.primaryCta.label}</span>
              </a>
              <Link
                href={hero.secondaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-sm border border-primary/50 bg-surface px-5 font-mono text-xs font-bold tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <span>{hero.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          {/* Right interactive architectural pipework showcase */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md border border-border bg-surface p-6 shadow-2xl sm:p-8">
              <div
                aria-hidden="true"
                className="animate-ambient-pulse pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary/15 blur-[90px]"
              />
              <div className="relative flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-primary/50 bg-background text-primary">
                    <WrenchIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-primary uppercase">
                      Master Plumbing Dispatch
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {activeMode.subtitle}
                    </p>
                  </div>
                </div>
                <span className="rounded-sm border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] font-bold text-primary">
                  {activeMode.badge}
                </span>
              </div>

              {/* Interactive valve system tabs */}
              <div className="relative mt-4 grid grid-cols-3 gap-2">
                {systemModes.map((mode) => {
                  const selected = mode.id === activeModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveModeId(mode.id)}
                      aria-pressed={selected}
                      className={`rounded-sm border px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider uppercase transition-colors ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-sm border border-border bg-background p-4">
                <svg
                  viewBox="0 0 480 240"
                  fill="none"
                  aria-hidden="true"
                  className="h-full w-full"
                >
                  <path
                    d="M36 180H168V84H292V144H444"
                    stroke="var(--border)"
                    strokeWidth="22"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M36 180H168V84H292V144H444"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="12 10"
                    className="animate-pipe-flow"
                  />
                  <circle
                    cx="168"
                    cy="84"
                    r="20"
                    fill="var(--surface)"
                    stroke="var(--primary)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="292"
                    cy="144"
                    r="16"
                    fill="var(--surface)"
                    stroke="var(--primary)"
                    strokeWidth="2.2"
                  />
                  <rect
                    x="192"
                    y="36"
                    width="80"
                    height="26"
                    rx="3"
                    fill="var(--surface)"
                    stroke="var(--primary)"
                    strokeOpacity="0.6"
                  />
                  <text
                    x="232"
                    y="53"
                    textAnchor="middle"
                    fill="var(--primary)"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {activeMode.readout}
                  </text>
                </svg>

                <span className="absolute right-3 bottom-3 rounded-sm border border-border bg-surface/90 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider text-primary">
                  {activeMode.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                {[
                  activeMode.metric1,
                  activeMode.metric2,
                  activeMode.metric3,
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-sm border border-border bg-background px-3 py-2.5"
                  >
                    <p className="font-mono text-sm font-bold text-primary">
                      {metric.value}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-pillar trust bar */}
        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-border pt-8 lg:grid-cols-4">
          {hero.pillars.map((pillar) => {
            const selected = activePillar === pillar.label;
            return (
              <button
                key={pillar.label}
                type="button"
                onClick={() =>
                  setActivePillar((prev) =>
                    prev === pillar.label ? null : pillar.label
                  )
                }
                aria-expanded={selected}
                className={`flex items-center gap-3 rounded-sm border p-2.5 text-left transition-colors ${
                  selected
                    ? "border-primary bg-surface"
                    : "border-transparent hover:border-border hover:bg-surface/60"
                }`}
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/60 text-primary">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <span className="font-mono text-[11px] font-semibold tracking-wider text-foreground">
                  {pillar.label}
                </span>
              </button>
            );
          })}
        </div>

        {activePillar && pillarDetails[activePillar] && (
          <div className="mt-3 flex flex-col justify-between gap-2 rounded-sm border border-primary/40 bg-surface px-4 py-3 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[11px] font-bold text-primary uppercase">
                {pillarDetails[activePillar].heading}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {pillarDetails[activePillar].copy}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActivePillar(null)}
              className="self-start font-mono text-[10px] font-bold text-muted-foreground hover:text-foreground sm:self-center"
            >
              DISMISS
            </button>
          </div>
        )}

        {/* 3-Step Burst Pipe Shutoff Guide */}
        <div className="mt-8 rounded-sm border border-border bg-surface">
          <button
            type="button"
            onClick={() => setShutoffOpen((prev) => !prev)}
            aria-expanded={shutoffOpen}
            className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-surface-elevated"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-sm bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground uppercase">
                Emergency Guide
              </span>
              <span className="font-mono text-xs font-semibold text-foreground">
                Burst Pipe Right Now? Follow This 3-Step Water Shutoff Checklist
              </span>
            </div>
            <span className="shrink-0 font-mono text-[11px] font-bold text-primary">
              {shutoffOpen ? "HIDE" : "OPEN GUIDE"}
            </span>
          </button>

          {shutoffOpen && (
            <div className="border-t border-border p-5">
              <div className="grid gap-4 md:grid-cols-3">
                {shutoffSteps.map((item) => {
                  const done = checkedSteps.includes(item.step);
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => toggleStep(item.step)}
                      aria-pressed={done}
                      className={`flex flex-col justify-between rounded-sm border p-4 text-left transition-colors ${
                        done
                          ? "border-primary bg-primary/10"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-primary">
                            STEP {item.step}
                          </span>
                          <span
                            className={`inline-flex h-5 w-5 items-center justify-center rounded-sm border ${
                              done
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border text-transparent"
                            }`}
                          >
                            <CheckIcon className="h-3 w-3" />
                          </span>
                        </div>
                        <p className="mt-2 text-xs font-bold text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <span className="font-mono text-[11px] text-muted-foreground">
                  Checklist progress:{" "}
                  <strong className="text-foreground">
                    {checkedSteps.length} / {shutoffSteps.length} complete
                  </strong>
                </span>
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 font-mono text-[11px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <PhoneIcon className="h-3 w-3" />
                  <span>CALL {siteConfig.phone}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
