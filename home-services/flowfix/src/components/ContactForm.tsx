"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { isValidServiceId } from "@/lib/booking";

interface ContactFormProps {
  initialService?: string;
  initialUrgency?: string;
  initialMessage?: string;
  minDate?: string;
}

export function ContactForm({
  initialService = "",
  initialUrgency = "",
  initialMessage = "",
  minDate,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState(
    isValidServiceId(initialService) ? initialService : ""
  );
  const [urgency, setUrgency] = useState<"emergency" | "scheduled">(
    initialUrgency === "emergency" ? "emergency" : "scheduled"
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          serviceId,
          urgency,
          preferredDate,
          message,
          website,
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
          text: data.error ?? "Please check your booking details.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: data.message ?? "Plumbing appointment confirmed!",
      });
      setName("");
      setPhone("");
      setEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please call our 24/7 dispatch line.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-foreground">
            Your Name *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Lee"
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-foreground">
            Phone Number *
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (800) 555-0148"
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-xs font-semibold text-foreground">
            Email (Optional)
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-foreground">
            Plumbing Service
          </span>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="">Select service...</option>
            {siteConfig.servicesSection.items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.priceFrom})
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-foreground">
            Preferred Date
          </span>
          <input
            type="date"
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "scheduled", label: "Standard Same-Day" },
            { id: "emergency", label: "45-Min Emergency Dispatch" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setUrgency(opt.id)}
            aria-pressed={urgency === opt.id}
            className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
              urgency === opt.id
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-foreground">
          Issue Details
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe the leak, drain backup, or water heater issue..."
          className="mt-1.5 w-full rounded-md border border-border bg-background p-3 text-sm text-foreground"
        />
      </label>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="sr-only"
        aria-hidden="true"
      />

      {status.text && (
        <p
          role="status"
          className={`rounded-md border px-4 py-3 text-xs font-semibold ${
            status.type === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-500"
              : "border-primary/40 bg-primary/10 text-primary"
          }`}
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-6 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
      >
        {status.type === "submitting" ? "Dispatching..." : "Request Plumber"}
      </button>
    </form>
  );
}
