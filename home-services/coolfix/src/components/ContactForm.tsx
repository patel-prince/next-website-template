"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { isValidServiceId } from "@/lib/booking";

interface ContactFormProps {
  initialService?: string;
  initialPropertyType?: string;
  initialMessage?: string;
  minDate?: string;
}

type FormStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

export function ContactForm({
  initialService = "",
  initialPropertyType = "",
  initialMessage = "",
  minDate,
}: ContactFormProps) {
  const validService = isValidServiceId(initialService) ? initialService : "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(validService);
  const [propertyType, setPropertyType] = useState<
    "residential" | "commercial"
  >(
    initialPropertyType === "commercial" || validService === "commercial"
      ? "commercial"
      : "residential"
  );
  const [urgency, setUrgency] = useState<"emergency" | "scheduled">(
    "scheduled"
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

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
          serviceId,
          propertyType,
          urgency,
          preferredDate,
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
          "Booking request received! Our dispatch team will confirm shortly.",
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
      className="space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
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
            className="block text-xs font-medium text-foreground"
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
            placeholder="Jordan Blake"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-medium text-foreground"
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
            placeholder="jordan@example.com"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-medium text-foreground"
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
            placeholder="+1 (555) 890-4420"
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="serviceId"
            className="block text-xs font-medium text-foreground"
          >
            Service Tier
          </label>
          <select
            id="serviceId"
            name="serviceId"
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="">General dispatch inquiry</option>
            {siteConfig.pricingSection.tiers.map((tier) => (
              <option key={tier.id} value={tier.id}>
                {tier.name} ({tier.priceLabel})
              </option>
            ))}
            <option value="commercial">Commercial Maintenance Proposal</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="propertyType"
            className="block text-xs font-medium text-foreground"
          >
            Property Type
          </label>
          <select
            id="propertyType"
            name="propertyType"
            value={propertyType}
            onChange={(e) =>
              setPropertyType(e.target.value as "residential" | "commercial")
            }
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="urgency"
            className="block text-xs font-medium text-foreground"
          >
            Dispatch Priority
          </label>
          <select
            id="urgency"
            name="urgency"
            value={urgency}
            onChange={(e) =>
              setUrgency(e.target.value as "emergency" | "scheduled")
            }
            className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option value="scheduled">Scheduled Visit</option>
            <option value="emergency">24/7 Emergency (47 min avg)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="preferredDate"
            className="block text-xs font-medium text-foreground"
          >
            Preferred Date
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
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-medium text-foreground"
        >
          Fault Symptoms &amp; Site Address
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Error code on display, warm airflow, strange noise, and property address..."
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {status.state === "error" && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs text-red-400"
        >
          {status.message}
        </p>
      )}

      {status.state === "success" && (
        <p
          role="status"
          className="rounded-lg border border-primary/40 bg-primary/15 px-4 py-2.5 text-xs text-primary-glow"
        >
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.state === "submitting"}
        className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-primary px-7 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status.state === "submitting" ? "Dispatching..." : "Book A Repair"}
      </button>
    </form>
  );
}
