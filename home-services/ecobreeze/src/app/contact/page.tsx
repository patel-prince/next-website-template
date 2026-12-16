import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Book Service",
  description: `Schedule eco-friendly AC cleaning with ${siteConfig.name}.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string; units?: string; type?: string }>;
}) {
  const { package: packageId, units, type } = await searchParams;
  const parsedUnits = units ? Number(units) : 1;
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Service Booking
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Schedule your AC cleaning
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
            Pick a package and share your preferred date. Our team will confirm
            your appointment window within a few hours.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              initialPackage={packageId}
              initialUnits={Number.isFinite(parsedUnits) ? parsedUnits : 1}
              initialUnitType={type}
              minDate={todayIso}
            />
          </div>

          <aside className="space-y-5 rounded-2xl border border-border bg-mint-soft/70 p-6">
            <div>
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <ClockIcon className="h-3.5 w-3.5" />
                <span>Service Hours</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.serviceHours}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <MailIcon className="h-3.5 w-3.5" />
                <span>Email</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.email}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <PhoneIcon className="h-3.5 w-3.5" />
                <span>Phone</span>
              </h2>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {siteConfig.phone}
              </p>
            </div>

            <div>
              <h2 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <MapPinIcon className="h-3.5 w-3.5" />
                <span>Location</span>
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
