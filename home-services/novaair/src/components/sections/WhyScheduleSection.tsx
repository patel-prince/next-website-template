"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserCheckIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function WhyScheduleSection() {
  const { whyChooseUs, brandsStrip } = siteConfig;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });
  const [zipInput, setZipInput] = useState("");
  const [zipResult, setZipResult] = useState<{
    valid: boolean;
    zip?: string;
    message: string;
  } | null>(null);

  function handleZipCheck(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = zipInput.trim();
    if (!/^\d{5}$/.test(cleaned)) {
      setZipResult({
        valid: false,
        message: "Please enter a valid 5-digit ZIP code.",
      });
      return;
    }
    setZipResult({
      valid: true,
      zip: cleaned,
      message: `Same-day technician dispatch available in ${cleaned} (est. 45–60 min arrival).`,
    });
  }

  async function handleQuickBook(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, preferredDate }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          text: data.error ?? "Please enter your name and phone number.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: data.message ?? "Appointment confirmed!",
      });
      setName("");
      setPhone("");
      setPreferredDate("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please call our 24/7 dispatch line.",
      });
    }
  }

  return (
    <section
      id="why-us"
      className="scroll-mt-28 border-y border-border bg-surface px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Why Choose Us + Technician portrait */}
            <div className="grid items-center gap-4 rounded-none border border-border bg-background p-6 sm:grid-cols-12 lg:col-span-5">
              <div className="sm:col-span-7">
                <h2 className="text-lg font-extrabold tracking-tight text-foreground uppercase">
                  <MaskedWords text={whyChooseUs.title} />
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {whyChooseUs.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium text-foreground"
                    >
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-none bg-primary text-primary-foreground">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none border border-border bg-surface sm:col-span-5">
                <Image
                  src={whyChooseUs.imageSrc}
                  alt={whyChooseUs.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right: Cobalt Blue Quick-Schedule Banner */}
            <div className="flex flex-col justify-between rounded-none bg-primary p-6 text-primary-foreground sm:p-8 lg:col-span-7">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight uppercase sm:text-2xl">
                  <MaskedWords text={whyChooseUs.quickSchedule.title} />
                </h2>
                <p className="mt-1 text-xs text-white/85 sm:text-sm">
                  {whyChooseUs.quickSchedule.subtitle}
                </p>

                <form
                  onSubmit={handleQuickBook}
                  className="mt-5 grid gap-2.5 sm:grid-cols-4"
                >
                  <label className="relative block">
                    <span className="sr-only">Your Name</span>
                    <UserCheckIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="h-11 w-full rounded-none border border-white/20 bg-white pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-500"
                    />
                  </label>

                  <label className="relative block">
                    <span className="sr-only">Phone Number</span>
                    <PhoneIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className="h-11 w-full rounded-none border border-white/20 bg-white pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-500"
                    />
                  </label>

                  <label className="relative block">
                    <span className="sr-only">Select Date</span>
                    <CalendarIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      aria-label="Select Date"
                      className="h-11 w-full rounded-none border border-white/20 bg-white pr-3 pl-9 text-xs text-slate-900"
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="h-11 w-full rounded-none bg-navy px-4 text-xs font-bold tracking-wider text-navy-foreground transition-colors hover:bg-slate-900 disabled:opacity-60"
                  >
                    {status.type === "submitting" ? "SENDING..." : "BOOK NOW"}
                  </button>
                </form>

                {status.text && (
                  <p
                    role="status"
                    className={`mt-3 rounded-none border px-3 py-2 text-xs font-medium ${
                      status.type === "error"
                        ? "border-red-300 bg-red-950/50 text-white"
                        : "border-white/30 bg-navy/60 text-white"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-4 text-xs font-medium text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  <span>{whyChooseUs.quickSchedule.trustPoints[0]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ClockIcon className="h-3.5 w-3.5" />
                  <span>{whyChooseUs.quickSchedule.trustPoints[1]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckIcon className="h-3.5 w-3.5" />
                  <span>{whyChooseUs.quickSchedule.trustPoints[2]}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Supported Brands / Systems Strip */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-none border border-border bg-background px-6 py-4 lg:flex-row">
            <span className="font-mono text-[11px] font-bold tracking-wider text-navy dark:text-sky-300">
              {brandsStrip.label}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {brandsStrip.brands.map((brand) => (
                <span
                  key={brand}
                  className="rounded-none border border-border bg-surface px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-muted-foreground"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* Same-Day Dispatch ZIP Checker */}
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-none border border-border bg-background px-6 py-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-none bg-primary text-primary-foreground">
                <MapPinIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold tracking-wide text-foreground uppercase">
                  Check Same-Day Technician Availability
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {zipResult
                    ? zipResult.message
                    : "Enter your 5-digit ZIP code to confirm express dispatch."}
                </p>
              </div>
            </div>

            <form
              onSubmit={handleZipCheck}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={zipInput}
                onChange={(e) => setZipInput(e.target.value)}
                placeholder="Enter ZIP (e.g. 75001)"
                aria-label="ZIP code for dispatch check"
                className="h-10 w-44 rounded-none border border-border bg-surface px-3 font-mono text-xs text-foreground"
              />
              <button
                type="submit"
                className="h-10 rounded-none bg-navy px-4 text-xs font-bold tracking-wider text-navy-foreground transition-colors hover:bg-primary"
              >
                CHECK ZIP
              </button>
              {zipResult?.valid && (
                <Link
                  href={`/contact?service=repair`}
                  className="inline-flex h-10 items-center rounded-none border border-primary bg-primary/10 px-4 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  BOOK IN {zipResult.zip}
                </Link>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
