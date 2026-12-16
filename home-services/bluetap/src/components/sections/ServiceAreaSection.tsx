"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { siteConfig } from "@/data/site";

export function ServiceAreaSection() {
  const { serviceArea } = siteConfig;
  const [activeZoneId, setActiveZoneId] = useState(serviceArea.mapZones[2].id);
  const [callbackPhone, setCallbackPhone] = useState("");
  const [callbackStatus, setCallbackStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const activeZone =
    serviceArea.mapZones.find((z) => z.id === activeZoneId) ??
    serviceArea.mapZones[0];
  const telHref = `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  async function handleCallback(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setCallbackStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Callback Request",
          phone: callbackPhone,
          suburb: activeZone.name,
          message: `5-minute callback requested for ${activeZone.name}.`,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setCallbackStatus({
          type: "error",
          text: data.error ?? "Please enter a valid phone number.",
        });
        return;
      }
      setCallbackStatus({
        type: "success",
        text: `Callback scheduled for ${activeZone.name}! Expect a call within 5 min.`,
      });
      setCallbackPhone("");
    } catch {
      setCallbackStatus({
        type: "error",
        text: "Network error. Please call us directly.",
      });
    }
  }

  return (
    <section
      id="service-area"
      className="scroll-mt-24 border-b border-border bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Proudly Serving checklist */}
            <SpotlightCard className="p-6 lg:col-span-4">
              <div>
                <p className="animate-tracking-settle font-mono text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                  {serviceArea.eyebrow}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                  <MaskedWords text={serviceArea.title} />
                </h2>

                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {serviceArea.suburbs.map((suburb) => (
                    <li
                      key={suburb}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{suburb}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex h-10 items-center justify-center rounded-sm bg-primary px-4 font-mono text-[11px] font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                {serviceArea.ctaLabel}
              </Link>
            </SpotlightCard>

            {/* Center: Interactive Dark Coverage Map */}
            <div className="relative min-h-[260px] overflow-hidden rounded-sm border border-border bg-surface p-4 lg:col-span-4">
              <div
                aria-hidden="true"
                className="animate-ambient-pulse pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]"
              />
              <div className="relative h-full min-h-[220px] w-full">
                {serviceArea.mapZones.map((zone) => {
                  const selected = zone.id === activeZoneId;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 rounded-sm border px-2 py-1 font-mono text-[9px] font-bold transition-all ${
                        selected
                          ? "z-10 border-primary bg-primary text-primary-foreground shadow-lg"
                          : "border-border bg-background/90 text-foreground hover:border-primary"
                      }`}
                    >
                      <MapPinIcon className="h-3 w-3 shrink-0" />
                      <span>{zone.name}</span>
                    </button>
                  );
                })}
              </div>
              <div className="relative mt-2 flex items-center justify-between border-t border-border pt-2.5 font-mono text-[11px]">
                <span className="text-muted-foreground">
                  Selected:{" "}
                  <strong className="text-foreground">{activeZone.name}</strong>
                </span>
                <span className="font-bold text-primary">{activeZone.eta}</span>
              </div>
            </div>

            {/* Right: Fast Quote Box */}
            <SpotlightCard highlighted className="p-6 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-primary uppercase">
                  {serviceArea.quoteBox.eyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-foreground">
                  {serviceArea.quoteBox.title}
                </h3>

                <ul className="mt-4 space-y-2">
                  {serviceArea.quoteBox.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 space-y-3">
                <form
                  onSubmit={handleCallback}
                  className="space-y-2 border-t border-border pt-4"
                >
                  <label className="block font-mono text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                    5-Minute Callback ({activeZone.name})
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      required
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      placeholder="Your phone number"
                      aria-label="Phone number for 5-minute callback"
                      className="h-10 min-w-0 flex-1 rounded-sm border border-border bg-background px-3 text-xs text-foreground"
                    />
                    <button
                      type="submit"
                      disabled={callbackStatus.type === "submitting"}
                      className="h-10 shrink-0 rounded-sm border border-primary bg-background px-3 font-mono text-[10px] font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground disabled:opacity-60"
                    >
                      {callbackStatus.type === "submitting" ? "..." : "CALL ME"}
                    </button>
                  </div>
                  {callbackStatus.text && (
                    <p
                      role="status"
                      className={`text-[11px] font-medium ${
                        callbackStatus.type === "error"
                          ? "text-red-400"
                          : "text-primary"
                      }`}
                    >
                      {callbackStatus.text}
                    </p>
                  )}
                </form>

                <Link
                  href={`/contact?suburb=${encodeURIComponent(activeZone.name)}`}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-primary px-4 font-mono text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <span>{serviceArea.quoteBox.ctaLabel}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={telHref}
                  className="flex items-center justify-center gap-1.5 font-mono text-[11px] font-semibold text-primary hover:underline"
                >
                  <PhoneIcon className="h-3 w-3" />
                  <span>OR CALL {siteConfig.phone}</span>
                </a>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
