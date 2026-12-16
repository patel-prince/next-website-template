"use client";

import Link from "next/link";
import { useState } from "react";
import { ClearhavenSelect } from "@/components/ClearhavenSelect";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { SERVICE_OPTIONS, SITE } from "@/data/site";

export function HeroSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");
  const [serviceId, setServiceId] = useState("shingle");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  const headlineWords = SITE.heroHeadline.split(" ");
  const selectOptions = SERVICE_OPTIONS.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  async function handleEstimateSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          serviceId,
          message: `Hero Free Estimate request (ZIP: ${zip || "Not provided"}).`,
        }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) {
        setName("");
        setPhone("");
        setZip("");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-label="Clearhaven roofing hero">
      {/* Full-Width Twilight Hero */}
      <SpotlightSurface className="bg-[#0e1319]">
        <img
          src="/images/hero-roof.jpg"
          alt="Modern charcoal home with newly installed Clearhaven architectural shingle roof at twilight"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0d1218]/92 via-[#0d1218]/72 to-[#0d1218]/30"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-20 pb-32 sm:px-6 sm:pt-28 sm:pb-36">
          <div className="max-w-xl">
            <h1 className="font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              {headlineWords.map((word, idx) => (
                <span
                  key={word}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  className="animate-hero-word mr-3 inline-block"
                >
                  {word}
                </span>
              ))}
            </h1>
            <p className="mt-3 text-base font-semibold text-white/95 sm:text-lg">
              {SITE.heroSubtitle}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300 sm:text-sm">
              {SITE.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#estimate-card"
                className="inline-flex items-center justify-center rounded-sm bg-[var(--brand-accent)] px-6 py-3 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase shadow-md transition hover:bg-[var(--brand-accent-hover)]"
              >
                GET FREE ESTIMATE
              </a>
              <Link
                href="#gallery"
                className="inline-flex items-center justify-center rounded-sm border border-white/35 bg-black/25 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:border-white hover:bg-white/10"
              >
                OUR WORK
              </Link>
            </div>
          </div>
        </div>
      </SpotlightSurface>

      {/* Overlapping Floating "Get Free Estimate" Card */}
      <div
        id="estimate-card"
        className="relative z-20 mx-auto -mt-20 max-w-5xl px-4 sm:px-6"
      >
        <div className="grid grid-cols-1 gap-8 rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-2xl sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Get Free Estimate
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Schedule a complimentary drone inspection & line-item roofing
              proposal. Transparent pricing with zero pressure.
            </p>
            <div className="mt-5">
              <Link
                href="#gallery"
                className="inline-flex items-center rounded-sm border border-[var(--border-subtle)] px-4 py-2 text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase transition hover:border-[var(--brand-accent)] hover:text-[var(--brand-ink)]"
              >
                OUR WORK
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleEstimateSubmit}
            className="space-y-3 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone"
                  className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                  Zip Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="Zip Code"
                  className="w-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">
                Service Type
              </label>
              <ClearhavenSelect
                value={serviceId}
                onValueChange={setServiceId}
                options={selectOptions}
                placeholder="Service Type"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-sm bg-[var(--brand-accent)] py-3 text-xs font-extrabold tracking-wider text-[var(--brand-accent-text)] uppercase shadow-sm transition hover:bg-[var(--brand-accent-hover)] disabled:opacity-60"
            >
              {status === "sending" ? "Submitting..." : "Submit Request"}
            </button>

            {status === "done" && (
              <p className="text-xs font-semibold text-emerald-400">
                Request received! Our estimator will call you today.
              </p>
            )}
            {status === "error" && (
              <p className="text-xs font-semibold text-red-400">
                Please enter a valid name and 7+ digit phone number.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
