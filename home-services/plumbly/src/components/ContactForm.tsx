"use client";

import { useState, type FormEvent } from "react";
import { PlumblySelect } from "@/components/PlumblySelect";
import { isValidServiceId } from "@/lib/booking";

const contactServiceOptions = [
  { value: "leak", label: "Leak Repair" },
  { value: "drain", label: "Drain Cleaning" },
  { value: "heater", label: "Water Heater Installation" },
  { value: "fixture", label: "Bathroom Fixture Repair" },
  { value: "repiping", label: "Home Repiping" },
] as const;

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
          text: data.error ?? "Please check your quote details.",
        });
        return;
      }
      setStatus({
        type: "success",
        text: data.message ?? "Free quote request received!",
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
      className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-bold text-foreground">Your Name *</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Maya Lin"
            className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface-soft px-3.5 text-sm text-foreground"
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
            placeholder="+1 (800) 555-0172"
            className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface-soft px-3.5 text-sm text-foreground"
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
            className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface-soft px-3.5 text-sm text-foreground"
          />
        </label>

        <div className="block">
          <span className="text-xs font-bold text-foreground">Service</span>
          <div className="mt-1.5">
            <PlumblySelect
              value={serviceId}
              onValueChange={setServiceId}
              options={contactServiceOptions}
              placeholder="Select service..."
              ariaLabel="Service"
              variant="form"
            />
          </div>
        </div>

        <label className="block">
          <span className="text-xs font-bold text-foreground">
            Preferred Date
          </span>
          <input
            type="date"
            min={minDate}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-border bg-surface-soft px-3.5 text-sm text-foreground"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-bold text-foreground">
          How Can We Help?
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your leak, water heater, or bathroom fixture..."
          className="mt-1.5 w-full rounded-xl border border-border bg-surface-soft p-3.5 text-sm text-foreground"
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
          className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
            status.type === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-600"
              : "border-olive/40 bg-olive/10 text-olive"
          }`}
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex h-11 w-full items-center justify-center rounded-full bg-olive px-7 text-xs font-bold tracking-wider text-olive-foreground transition-colors hover:bg-olive-hover disabled:opacity-60 sm:w-auto"
      >
        {status.type === "submitting" ? "SENDING..." : "GET A FREE QUOTE"}
      </button>
    </form>
  );
}
