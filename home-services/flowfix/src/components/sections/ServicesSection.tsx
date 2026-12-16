import Link from "next/link";
import {
  ArrowRightIcon,
  DropletsIcon,
  FlameIcon,
  SearchIcon,
  ShieldCheckIcon,
  WavesIcon,
  WrenchIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig, type PlumbingServiceItem } from "@/data/site";

function ServiceIcon({ icon }: { icon: PlumbingServiceItem["icon"] }) {
  if (icon === "droplets") return <DropletsIcon className="h-5 w-5" />;
  if (icon === "waves") return <WavesIcon className="h-5 w-5" />;
  if (icon === "flame") return <FlameIcon className="h-5 w-5" />;
  if (icon === "wrench") return <WrenchIcon className="h-5 w-5" />;
  if (icon === "search") return <SearchIcon className="h-5 w-5" />;
  return <ShieldCheckIcon className="h-5 w-5" />;
}

export function ServicesSection() {
  const { servicesSection } = siteConfig;

  return (
    <section
      id="services"
      className="scroll-mt-28 bg-background px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            {servicesSection.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {servicesSection.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicesSection.items.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <Link
                href={`/contact?service=${item.id}`}
                className="group flex h-full flex-col justify-between rounded-lg border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface-elevated text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <ServiceIcon icon={item.icon} />
                    </span>
                    <span className="rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
                      {item.eta}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-foreground group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-xs font-bold text-foreground">
                    {item.priceFrom}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <span>Book</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
