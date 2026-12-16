"use client";

import { useState } from "react";
import { LeakLaughSelect } from "@/components/LeakLaughSelect";
import { Reveal } from "@/components/Reveal";
import { CAREERS_SECTION, SITE } from "@/data/site";

const EXPERIENCE_OPTIONS = [
  { value: "1-2 years", label: "1–2 years" },
  { value: "3-5 years", label: "3–5 years" },
  { value: "5+ years", label: "5+ years (Journeyman / Master)" },
];

export function HiringAndPipeSection() {
  const [showApply, setShowApply] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("3-5 years");
  const [specialty, setSpecialty] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );

  async function handleQuickApply(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          serviceId: "plumbing",
          message: `Quick Job Application (${experience} exp) — Specialty: ${specialty || "Service Tech"}`,
        }),
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) {
        setName("");
        setPhone("");
        setSpecialty("");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="bg-[var(--bg-page)] py-14 sm:py-16"
      aria-labelledby="hiring-heading"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12">
        {/* Left: Now Hiring */}
        <Reveal className="md:col-span-6 md:pl-8">
          <h2
            id="hiring-heading"
            className="text-lg font-extrabold tracking-[0.12em] text-[var(--brand-primary)] uppercase"
          >
            {CAREERS_SECTION.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            {CAREERS_SECTION.intro}
          </p>

          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--text-primary)]">
            {CAREERS_SECTION.requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 className="mt-6 text-xs font-extrabold tracking-wider text-[var(--text-primary)] uppercase">
            {CAREERS_SECTION.benefitsTitle}
          </h3>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[var(--text-primary)]">
            {CAREERS_SECTION.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowApply((prev) => !prev)}
              className="inline-flex items-center rounded-xs bg-[var(--brand-primary)] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[var(--brand-primary-hover)]"
            >
              {showApply ? "Hide Application" : "Apply in 60 Seconds"}
            </button>
            <span className="text-xs text-[var(--text-muted)]">
              or email{" "}
              <a
                href={`mailto:${SITE.careersEmail}`}
                className="font-semibold text-[var(--brand-primary)] underline underline-offset-2"
              >
                {SITE.careersEmail}
              </a>
            </span>
          </div>

          {showApply && (
            <form
              onSubmit={handleQuickApply}
              className="mt-4 space-y-3 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  aria-label="Applicant full name"
                  className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  aria-label="Applicant phone number"
                  className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <LeakLaughSelect
                  value={experience}
                  onValueChange={setExperience}
                  options={EXPERIENCE_OPTIONS}
                  placeholder="Years experience"
                />
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder="Trade / License (optional)"
                  aria-label="Trade or license specialty"
                  className="rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-xs bg-[#1e2227] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-black disabled:opacity-60"
              >
                {status === "sending" ? "Submitting..." : "Submit Application"}
              </button>

              {status === "done" && (
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Application received! Our hiring manager will call you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-xs font-semibold text-red-700 dark:text-red-300">
                  Please check your name and phone number and try again.
                </p>
              )}
            </form>
          )}
        </Reveal>

        {/* Right: Dramatic Chrome P-Trap & Water Splash */}
        <Reveal delayMs={120} className="md:col-span-6">
          <div className="relative overflow-hidden rounded-xs bg-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-6 h-24 rounded-full bg-sky-200/40 blur-2xl"
            />
            <img
              src="/images/pipe-splash.svg"
              alt="Polished chrome plumbing P-trap pipe with clean water splash"
              className="animate-float-gentle relative mx-auto h-72 w-full max-w-md object-contain sm:h-96"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
