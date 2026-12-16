"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { PlumblySelect } from "@/components/PlumblySelect";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

const estimateServices = [
  { value: "leak", label: "Leak Repair" },
  { value: "drain", label: "Drain Cleaning" },
  { value: "heater", label: "Water Heater" },
  { value: "fixture", label: "Bathroom Fixture" },
  { value: "repiping", label: "Repiping" },
] as const;

export function HowItWorksSection() {
  const { howItWorks, estimateBanner } = siteConfig;
  const [serviceId, setServiceId] =
    useState<(typeof estimateServices)[number]["value"]>("leak");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  async function handleQuickEstimate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Quick Estimate Request",
          phone,
          serviceId,
          message: `Quick free estimate requested for ${serviceId}.`,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text: data.error ?? "Please enter a valid phone number.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: data.message ?? "Estimate request received! We'll call shortly.",
      });
      setPhone("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please try the full quote form.",
      });
    }
  }

  return (
    <section id="how-it-works" className="scroll-mt-24">
      {/* Crisp White 3-Step Timeline */}
      <div className="border-y border-border bg-surface px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
              {howItWorks.title}
            </h2>

            <div className="relative mt-10 grid gap-8 sm:grid-cols-3">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-6 right-1/6 left-1/6 hidden h-0.5 bg-border sm:block"
              />

              {howItWorks.steps.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center"
                >
                  <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-olive font-display text-xl font-extrabold text-olive-foreground shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-display text-base font-extrabold tracking-wide text-foreground uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-5 text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Interactive Olive Free Estimate & Quick Callback Band */}
      <div className="bg-olive px-4 py-10 text-olive-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-extrabold tracking-wide uppercase sm:text-3xl">
                {estimateBanner.title}
              </h2>
              <p className="mt-1 text-xs text-white/80">
                Select a service and drop your number for a fast callback, or{" "}
                <Link
                  href={`/contact?service=${serviceId}`}
                  className="underline hover:text-white"
                >
                  use the full quote form
                </Link>
                .
              </p>
            </div>

            <form
              onSubmit={handleQuickEstimate}
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <PlumblySelect
                value={serviceId}
                onValueChange={(next) =>
                  setServiceId(
                    next as (typeof estimateServices)[number]["value"]
                  )
                }
                options={estimateServices}
                ariaLabel="Select plumbing service"
                variant="olive-bar"
              />

              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                aria-label="Phone number for free estimate"
                className="h-11 w-full rounded-full border border-white/25 bg-white px-4 text-xs font-medium text-[#232b18] placeholder:text-[#555e49] sm:w-52"
              />

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#ede4d3] px-7 text-xs font-bold tracking-wider text-[#232b18] transition-colors hover:bg-white disabled:opacity-60"
              >
                {status.type === "submitting"
                  ? "SENDING..."
                  : estimateBanner.ctaLabel}
              </button>
            </form>
          </div>

          {status.text && (
            <p
              role="status"
              className={`mt-4 rounded-xl border px-4 py-2.5 text-xs font-semibold ${
                status.type === "error"
                  ? "border-red-300/50 bg-red-950/40 text-white"
                  : "border-white/30 bg-black/20 text-[#f8f4ec]"
              }`}
            >
              {status.text}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
