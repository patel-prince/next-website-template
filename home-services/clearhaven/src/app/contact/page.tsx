import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE.brandName}`,
  description: `Schedule a free drone roof inspection or estimate with ${SITE.brandName}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultService = params.service ?? "";

  return (
    <section className="bg-[var(--bg-page)] py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-ink)] uppercase">
            Free Drone Inspection
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[var(--text-primary)]">
            Contact {SITE.brandName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Need a hail-damage inspection, architectural shingle replacement,
            standing-seam metal quote, or commercial TPO repair? Reach out
            below.
          </p>

          <div className="mt-8 space-y-4 rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 text-sm">
            <div className="flex items-center gap-3">
              <PhoneIcon className="h-4 w-4 text-[var(--brand-ink)]" />
              <a
                href={SITE.phoneHref}
                className="font-semibold text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MailIcon className="h-4 w-4 text-[var(--brand-ink)]" />
              <a
                href={`mailto:${SITE.email}`}
                className="text-[var(--text-muted)] hover:text-[var(--brand-ink)]"
              >
                {SITE.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <ClockIcon className="h-4 w-4 text-[var(--brand-ink)]" />
              <span className="text-[var(--text-muted)]">{SITE.hours}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPinIcon className="h-4 w-4 text-[var(--brand-ink)]" />
              <span className="text-[var(--text-muted)]">{SITE.address}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
