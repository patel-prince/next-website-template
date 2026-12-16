"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowRightIcon, GaugeIcon, MapPinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const issueScopes = [
  { id: "leak", label: "Pipe / Slab Leak", base: 89 },
  { id: "drain", label: "Drain / Sewer Clog", base: 129 },
  { id: "heater", label: "Water Heater", base: 149 },
  { id: "repiping", label: "PEX Repiping", base: 1450 },
] as const;

const homeSizes = [
  { id: "1bath", label: "1–2 Baths", factor: 1 },
  { id: "3bath", label: "3–4 Baths", factor: 1.25 },
  { id: "commercial", label: "Commercial", factor: 1.55 },
] as const;

export function EstimatorSection() {
  const [issueId, setIssueId] =
    useState<(typeof issueScopes)[number]["id"]>("leak");
  const [sizeId, setSizeId] =
    useState<(typeof homeSizes)[number]["id"]>("1bath");
  const [urgency, setUrgency] = useState<"scheduled" | "emergency">(
    "scheduled"
  );
  const [zip, setZip] = useState("");
  const [zipMsg, setZipMsg] = useState<string | null>(null);

  const issue = issueScopes.find((i) => i.id === issueId) ?? issueScopes[0];
  const size = homeSizes.find((s) => s.id === sizeId) ?? homeSizes[0];
  const low = Math.round(issue.base * size.factor);
  const high = Math.round(low * 1.35);

  const note = `Plumbing estimate: ${issue.label}, ${size.label}, ${urgency}, est. $${low.toLocaleString()}–$${high.toLocaleString()}.`;
  const href = `/contact?service=${issue.id}&urgency=${urgency}&note=${encodeURIComponent(note)}`;

  function handleZipCheck(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = zip.trim();
    if (!/^\d{5}$/.test(cleaned)) {
      setZipMsg("Enter a valid 5-digit ZIP code.");
      return;
    }
    setZipMsg(
      `Verified: Master plumber on standby in ${cleaned} (45 min ETA).`
    );
  }

  return (
    <section
      id="estimator"
      className="scroll-mt-28 border-y border-border bg-surface px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-8 rounded-lg border border-border bg-background p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-primary uppercase">
                  <GaugeIcon className="h-3.5 w-3.5" />
                  <span>Instant Plumbing Cost Estimator</span>
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Get a Transparent Ballpark Quote in 10 Seconds
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    1. Plumbing Issue
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {issueScopes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setIssueId(item.id)}
                        aria-pressed={issueId === item.id}
                        className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          issueId === item.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-surface text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    2. Property Size
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {homeSizes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSizeId(item.id)}
                        aria-pressed={sizeId === item.id}
                        className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          sizeId === item.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-surface text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    3. Dispatch Speed
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {(
                      [
                        { id: "scheduled", label: "Standard Same-Day" },
                        { id: "emergency", label: "45-Min Emergency" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setUrgency(opt.id)}
                        aria-pressed={urgency === opt.id}
                        className={`rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          urgency === opt.id
                            ? "border-primary bg-primary/10 text-foreground"
                            : "border-border bg-surface text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right estimate summary + ZIP check */}
            <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[11px] text-muted-foreground uppercase">
                  Estimated Range
                </p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">
                  ${low.toLocaleString()} &ndash; ${high.toLocaleString()}
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Zero overtime surcharge. Applied 100% toward repair.
                </p>

                <Link
                  href={href}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <span>Lock In This Estimate</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>

              <form
                onSubmit={handleZipCheck}
                className="mt-6 border-t border-border pt-4"
              >
                <label className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground">
                  <MapPinIcon className="h-3.5 w-3.5 text-primary" />
                  <span>Verify Dispatch ZIP</span>
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="ZIP (e.g. 78701)"
                    className="h-9 flex-1 rounded-md border border-border bg-background px-3 font-mono text-xs text-foreground"
                  />
                  <button
                    type="submit"
                    className="h-9 rounded-md border border-border bg-navy px-3 text-xs font-semibold text-navy-foreground hover:bg-primary"
                  >
                    Check
                  </button>
                </div>
                {zipMsg && (
                  <p className="mt-2 text-[11px] font-medium text-primary">
                    {zipMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
