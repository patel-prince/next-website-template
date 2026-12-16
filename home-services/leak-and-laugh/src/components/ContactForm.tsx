"use client";

import { useState } from "react";
import { LeakLaughSelect } from "@/components/LeakLaughSelect";
import { SERVICE_OPTIONS } from "@/data/site";

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState(defaultService);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const selectOptions = SERVICE_OPTIONS.map((item) => ({
    value: item.id,
    label: item.label,
  }));

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await fetch("/api/contact", {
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

      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          type: "error",
          text: data.error || "Please check your details and try again.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thanks! Our dispatch team will call you back shortly.",
        });
        setName("");
        setPhone("");
        setEmail("");
        setServiceId("");
        setPreferredDate("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please call us directly if this is urgent.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot field */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Taylor"
            className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 842-9310"
            className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            Service
          </label>
          <LeakLaughSelect
            id="contact-service"
            value={serviceId}
            onValueChange={setServiceId}
            options={selectOptions}
            placeholder="Select service..."
          />
        </div>

        <div>
          <label
            htmlFor="contact-date"
            className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
          >
            Preferred Date
          </label>
          <input
            id="contact-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
        >
          How Can We Help?
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your plumbing repair, remodel, water heater, or excavation project..."
          className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
        />
      </div>

      {status.type !== "idle" && (
        <p
          role="status"
          className={`rounded px-3.5 py-2.5 text-sm font-medium ${
            status.type === "success"
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          {status.text}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center rounded-xs bg-[var(--brand-primary)] px-7 py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-primary-hover)] disabled:opacity-60"
      >
        {submitting ? "Sending Request..." : "Request Free Estimate"}
      </button>
    </form>
  );
}
