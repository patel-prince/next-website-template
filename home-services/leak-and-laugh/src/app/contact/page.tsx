import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Contact | ${SITE.brandName}`,
  description: `Request a free plumbing or remodeling estimate from ${SITE.brandName}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const defaultService = params.service ?? "";

  return (
    <section className="bg-[var(--bg-surface)] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
            Free Estimates
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)]">
            Contact {SITE.brandName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
            Need a quick leak repair, water heater swap, or full bathroom
            remodel? Fill out the form and our friendly dispatch team will
            follow up promptly.
          </p>

          <div className="mt-8 space-y-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 text-sm">
            <div className="flex items-center gap-3">
              <PhoneIcon className="h-4 w-4 text-[var(--brand-primary)]" />
              <a
                href={SITE.phoneHref}
                className="font-semibold text-[var(--text-primary)] hover:text-[var(--brand-primary)]"
              >
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MailIcon className="h-4 w-4 text-[var(--brand-primary)]" />
              <a
                href={`mailto:${SITE.email}`}
                className="text-[var(--text-muted)] hover:text-[var(--brand-primary)]"
              >
                {SITE.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <ClockIcon className="h-4 w-4 text-[var(--brand-primary)]" />
              <span className="text-[var(--text-muted)]">{SITE.hours}</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPinIcon className="h-4 w-4 text-[var(--brand-primary)]" />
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
