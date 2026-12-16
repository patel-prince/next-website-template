"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/data/site";
import { isValidServiceId } from "@/lib/booking";

interface ContactFormProps {
  initialService?: string;
  minDate?: string;
}

export function ContactForm({
  initialService = "",
  minDate,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState(
    isValidServiceId(initialService) ? initialService : ""
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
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
        text: data.message ?? "Appointment confirmed!",
      });
      setName("");
      setPhone("");
      setEmail("");
      setPreferredDate("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please call us directly.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-none border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold text-foreground">Your Name *</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Carter"
            className="mt-1.5 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-foreground">
            Phone Number *
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (800) 555-0194"
            className="mt-1.5 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="text-xs font-bold text-foreground">
            Email (Optional)
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>

        <label className="block">
          <span className="text-xs font-bold text-foreground">
            Service Type
          </span>
          <select
            value={serviceId}
            onChange={(e) => setServiceId(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="">Select service...</option>
            {siteConfig.servicesSection.items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.priceFrom})
              </option>
            ))}
            <option value="amc">Annual Maintenance (AMC)</option>
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-bold text-foreground">
            Preferred Date
          </span>
          <input
            type="date"
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-none border border-border bg-background px-3 text-sm text-foreground"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-bold text-foreground">
          Issue or Property Notes
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your AC type (Split / Window / VRF) and issue..."
          className="mt-1.5 w-full rounded-none border border-border bg-background p-3 text-sm text-foreground"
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
          className={`rounded-none border px-4 py-3 text-xs font-semibold ${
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
        className="inline-flex h-12 w-full items-center justify-center rounded-none bg-primary px-6 text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
      >
        {status.type === "submitting"
          ? "CONFIRMING..."
          : "BOOK APPOINTMENT NOW"}
      </button>
    </form>
  );
}
