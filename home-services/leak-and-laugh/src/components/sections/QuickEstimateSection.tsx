"use client";

import { useState } from "react";
import { AlertIcon, ChevronDownIcon } from "@/components/Icons";
import { LeakLaughSelect } from "@/components/LeakLaughSelect";
import { EMERGENCY_STEPS, ESTIMATE_RANGES, SERVICE_OPTIONS } from "@/data/site";

export function QuickEstimateSection() {
  const [serviceId, setServiceId] = useState("plumbing");
  const [urgency, setUrgency] = useState<"standard" | "emergency">("standard");
  const [phone, setPhone] = useState("");
  const [showShutoffGuide, setShowShutoffGuide] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  const selectOptions = SERVICE_OPTIONS.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  const range = ESTIMATE_RANGES[serviceId] ?? ESTIMATE_RANGES.plumbing;

  async function handleCallback(e: React.FormEvent) {
    e.preventDefault();
    if (!phone.trim()) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Quick Estimate Callback",
          phone,
          serviceId,
          message: `Quick estimate request (${urgency} dispatch).`,
        }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) setPhone("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-slate-band)] py-10 text-white"
      aria-labelledby="quick-estimate-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.16em] text-[var(--brand-accent)] uppercase">
              Instant Ballpark Estimator
            </p>
            <h2
              id="quick-estimate-heading"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              Check Your Estimate & Request a Call
            </h2>
            <p className="mt-1.5 text-sm text-white/80">
              Typical range:{" "}
              <span className="font-extrabold text-[var(--brand-accent)]">
                {urgency === "standard" ? range.standard : range.emergency}
              </span>{" "}
              • {range.timeline}
            </p>
          </div>

          <form
            onSubmit={handleCallback}
            className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12 lg:col-span-8"
          >
            <div className="sm:col-span-4">
              <LeakLaughSelect
                value={serviceId}
                onValueChange={setServiceId}
                options={selectOptions}
                placeholder="Select service"
              />
            </div>

            <div className="flex overflow-hidden rounded border border-white/25 bg-[#1e2227]/60 p-0.5 sm:col-span-3">
              <button
                type="button"
                onClick={() => setUrgency("standard")}
                className={`flex-1 rounded-xs py-2 text-[11px] font-bold tracking-wider uppercase transition ${
                  urgency === "standard"
                    ? "bg-white text-[#1e2227]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setUrgency("emergency")}
                className={`flex-1 rounded-xs py-2 text-[11px] font-bold tracking-wider uppercase transition ${
                  urgency === "emergency"
                    ? "bg-[var(--brand-accent)] text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Urgent
              </button>
            </div>

            <div className="sm:col-span-3">
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                aria-label="Phone number for quick estimate callback"
                className="w-full rounded border border-white/25 bg-white px-3.5 py-2.5 text-sm text-[#1e2227] placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-xs bg-[var(--brand-accent)] px-4 py-2.5 text-xs font-extrabold tracking-wider text-white uppercase transition hover:bg-[var(--brand-accent-hover)] disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Call Me"}
              </button>
            </div>
          </form>
        </div>

        {status === "done" && (
          <p className="mt-3 text-xs font-semibold text-emerald-300">
            Got it! Our dispatch desk will call you shortly with exact pricing.
          </p>
        )}
        {status === "error" && (
          <p className="mt-3 text-xs font-semibold text-amber-200">
            Please enter a valid 7+ digit phone number or call us directly.
          </p>
        )}

        {/* Emergency "While You Wait" 3-Step Shutoff Guide */}
        <div className="mt-6 rounded-sm border border-white/15 bg-[#1e2227]/60">
          <button
            type="button"
            onClick={() => setShowShutoffGuide((prev) => !prev)}
            aria-expanded={showShutoffGuide}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white/5"
          >
            <span className="flex items-center gap-2">
              <AlertIcon className="h-4 w-4 text-[var(--brand-accent)]" />
              <span>
                Burst Pipe Right Now? See 3-Step Shutoff Guide While We’re On
                The Way
              </span>
            </span>
            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                showShutoffGuide ? "rotate-180" : ""
              }`}
            />
          </button>

          {showShutoffGuide && (
            <div className="grid grid-cols-1 gap-4 border-t border-white/15 p-4 sm:grid-cols-3">
              {EMERGENCY_STEPS.map((item) => (
                <div key={item.step} className="rounded bg-white/5 p-3">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--brand-accent)] text-xs font-extrabold text-white">
                    {item.step}
                  </span>
                  <p className="mt-2 text-xs font-bold text-white uppercase">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
