import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: `Schedule 24/7 AC repair, installation, cleaning, or maintenance with ${siteConfig.name}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            {siteConfig.serviceHours}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            Book Your AC Appointment
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Fast dispatch for AC repair, installation, deep foam cleaning, and
            gas refilling with upfront pricing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm initialService={service} minDate={todayIso} />
          </div>

          <aside className="space-y-5 rounded-none border border-border bg-surface p-6">
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                <ClockIcon className="h-3.5 w-3.5" />
                <span>Support Hours</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.serviceHours}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>24/7 Dispatch Line</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.phone}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                <MailIcon className="h-3.5 w-3.5" />
                <span>Email</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.email}
              </p>
            </div>
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs font-bold text-primary uppercase">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>Coverage</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-foreground">
                {siteConfig.cityBadge}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
