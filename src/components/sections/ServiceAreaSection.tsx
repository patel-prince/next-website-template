import Link from "next/link";
import { ArrowRightIcon, MapPinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ServiceAreaSection() {
  const { serviceAreas } = siteConfig;

  return (
    <section
      id="service-areas"
      className="scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-2xl border border-border bg-mint-soft/65 p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {serviceAreas.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {serviceAreas.title}
                </h2>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                  {serviceAreas.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card px-3.5 py-1.5 text-xs font-semibold text-primary">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  {serviceAreas.availabilityNote}
                </span>
                <Link
                  href="/contact"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <span>Check Your ZIP</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceAreas.zones.map((zone) => (
                <div
                  key={zone.name}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-2xs"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mint-soft text-primary">
                    <MapPinIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-foreground">
                      {zone.name}
                    </div>
                    <div className="font-mono text-[11px] text-muted-foreground">
                      ZIP: {zone.zipCodes}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
