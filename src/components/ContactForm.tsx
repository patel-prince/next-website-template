"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { TIME_WINDOWS } from "@/lib/booking";
import {
  AC_UNIT_TYPES,
  calculateQuote,
  isValidPackageId,
  isValidUnitType,
  type AcUnitTypeId,
} from "@/lib/quote";

interface ContactFormProps {
  initialPackage?: string;
  initialUnits?: number;
  initialUnitType?: string;
  minDate?: string;
}

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactForm({
  initialPackage = "",
  initialUnits = 1,
  initialUnitType = "split",
  minDate,
}: ContactFormProps) {
  const validPackage = isValidPackageId(initialPackage) ? initialPackage : "";
  const validType: AcUnitTypeId = isValidUnitType(initialUnitType)
    ? initialUnitType
    : "split";
  const clampedUnits = Math.max(1, Math.min(12, Math.floor(initialUnits || 1)));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPackage, setSelectedPackage] = useState(validPackage);
  const [unitType, setUnitType] = useState<AcUnitTypeId>(validType);
  const [units, setUnits] = useState(clampedUnits);
  const [preferredDate, setPreferredDate] = useState("");
  const [timeWindow, setTimeWindow] = useState<
    "morning" | "afternoon" | "evening"
  >("morning");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  const estimate = selectedPackage
    ? calculateQuote({
        packageId: selectedPackage,
        unitType,
        units,
      })
    : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          packageId: selectedPackage,
          unitType,
          units,
          preferredDate,
          timeWindow,
          message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          state: "error",
          message:
            data.error ?? "Something went wrong. Please check your details.",
        });
        return;
      }

      setStatus({
        state: "success",
        message:
          data.message ??
          "Booking request received! We will confirm your time slot shortly.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setStatus({
        state: "error",
        message: "Network error. Please try again in a moment.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-2xs sm:p-7"
    >
      {/* Hidden honeypot field for spam bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold text-foreground"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold text-foreground"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold text-foreground"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 234-5678"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="package"
            className="block text-xs font-semibold text-foreground"
          >
            Service Package
          </label>
          <select
            id="package"
            name="package"
            value={selectedPackage}
            onChange={(e) => setSelectedPackage(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">General question / custom quote</option>
            {siteConfig.packagesSection.packages.map((pkg) => (
              <option key={pkg.id} value={pkg.id}>
                {pkg.name} (${pkg.price} {pkg.unit})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="unitType"
            className="block text-xs font-semibold text-foreground"
          >
            AC Unit Type
          </label>
          <select
            id="unitType"
            name="unitType"
            value={unitType}
            onChange={(e) => setUnitType(e.target.value as AcUnitTypeId)}
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {AC_UNIT_TYPES.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="units"
            className="block text-xs font-semibold text-foreground"
          >
            Number of Units
          </label>
          <input
            id="units"
            name="units"
            type="number"
            min={1}
            max={12}
            required
            value={units}
            onChange={(e) =>
              setUnits(Math.max(1, Math.min(12, Number(e.target.value) || 1)))
            }
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="preferredDate"
            className="block text-xs font-semibold text-foreground"
          >
            Preferred Date (optional)
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="timeWindow"
            className="block text-xs font-semibold text-foreground"
          >
            Arrival Window
          </label>
          <select
            id="timeWindow"
            name="timeWindow"
            value={timeWindow}
            onChange={(e) =>
              setTimeWindow(
                e.target.value as "morning" | "afternoon" | "evening"
              )
            }
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot.id} value={slot.id}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold text-foreground"
        >
          Address &amp; access notes
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Neighborhood or street address, parking notes, or specific issues (odors, weak airflow, leaks)..."
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {estimate && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-mint-soft px-4 py-3 text-xs">
          <span className="font-medium text-foreground">
            Estimated total ({estimate.units} × {estimate.unitTypeLabel},{" "}
            {estimate.packageName}):
          </span>
          <span className="text-base font-bold text-primary">
            ${estimate.total}
            {estimate.discount > 0 && (
              <span className="ml-1.5 text-[11px] font-medium text-muted-foreground">
                (includes -${estimate.discount} multi-unit savings)
              </span>
            )}
          </span>
        </div>
      )}

      {status.state === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-700 dark:text-red-400"
        >
          {status.message}
        </p>
      )}

      {status.state === "success" && (
        <p
          role="status"
          className="rounded-lg border border-primary/30 bg-mint-soft px-4 py-2.5 text-xs font-medium text-primary"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.state === "submitting"}
        className="inline-flex h-10 w-full items-center justify-center rounded-full bg-primary px-7 text-xs font-semibold text-primary-foreground shadow-xs transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status.state === "submitting" ? "Scheduling..." : "Request Booking"}
      </button>
    </form>
  );
}
