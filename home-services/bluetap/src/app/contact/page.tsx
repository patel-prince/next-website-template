import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import {
  ClockIcon,
  MailIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Book A Plumber",
  description: `Request a fast plumbing quote or 24/7 emergency dispatch from ${siteConfig.name}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; suburb?: string; note?: string }>;
}) {
  const { service, suburb, note } = await searchParams;
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
            {siteConfig.serviceHours}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Need a Plumber? We&apos;re Ready To Help.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Quick response, upfront pricing, and zero call-out fee during
            standard hours.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              initialService={service}
              initialSuburb={suburb}
              initialMessage={note}
              minDate={todayIso}
            />
          </div>

          <aside className="space-y-5 rounded-sm border border-border bg-surface p-6">
            <div>
              <h2 className="flex items-center gap-2 font-mono text-[11px] font-bold text-primary uppercase">
                <ClockIcon className="h-3.5 w-3.5" />
                <span>Availability</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.serviceHours}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-[11px] font-bold text-primary uppercase">
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>Direct Line</span>
              </h2>
              <p className="mt-1.5 font-mono text-sm font-semibold text-foreground">
                {siteConfig.phone}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-[11px] font-bold text-primary uppercase">
                <MailIcon className="h-3.5 w-3.5" />
                <span>Email</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.email}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-[11px] font-bold text-primary uppercase">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>License</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.licenseNumber} · Fully Insured
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
