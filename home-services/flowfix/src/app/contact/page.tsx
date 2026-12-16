import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Book A Plumber",
  description: `Schedule 24/7 emergency plumbing, leak detection, or water heater repair with ${siteConfig.name}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    urgency?: string;
    note?: string;
  }>;
}) {
  const { service, urgency, note } = await searchParams;
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            {siteConfig.serviceHours}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Book A Licensed Plumber
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            45-minute average metro arrival for burst pipes, drain backups, and
            water heater outages with upfront flat-rate pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              initialService={service}
              initialUrgency={urgency}
              initialMessage={note}
              minDate={todayIso}
            />
          </div>

          <aside className="space-y-5 rounded-lg border border-border bg-surface p-6">
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                <ClockIcon className="h-3.5 w-3.5" />
                <span>Dispatch Hours</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.serviceHours}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>24/7 Emergency Line</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.phone}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                <MailIcon className="h-3.5 w-3.5" />
                <span>Email</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.email}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>Dispatch Hub</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.address}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
