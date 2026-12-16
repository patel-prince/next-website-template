import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Book A Repair",
  description: `Schedule 24/7 AC repair, diagnostics, or commercial installation with ${siteConfig.name}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; property?: string; note?: string }>;
}) {
  const { service, property, note } = await searchParams;
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-primary-glow">
            {siteConfig.hero.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Book A Repair Or Request Proposal
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Our in-house dispatch desk confirms arrival windows within minutes
            for residential emergencies and commercial service agreements.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              initialService={service}
              initialPropertyType={property}
              initialMessage={note}
              minDate={todayIso}
            />
          </div>

          <aside className="space-y-5 rounded-2xl border border-border bg-surface p-6">
            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs text-primary-glow">
                <ClockIcon className="h-3.5 w-3.5" />
                <span>Dispatch Hours</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.serviceHours}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs text-primary-glow">
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>Emergency Line</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.phone}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs text-primary-glow">
                <MailIcon className="h-3.5 w-3.5" />
                <span>Email</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.email}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-2 font-mono text-xs text-primary-glow">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>Headquarters</span>
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                {siteConfig.address}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
