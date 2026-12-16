import Image from "next/image";
import Link from "next/link";
import { CornerBrackets } from "@/components/CornerBrackets";
import {
  GridIcon,
  SettingsIcon,
  ShieldCheckIcon,
  WrenchIcon,
  ZapIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

function ServiceIcon({
  icon,
}: {
  icon: "wrench" | "settings" | "grid" | "shield" | "zap";
}) {
  if (icon === "wrench") return <WrenchIcon className="h-4 w-4" />;
  if (icon === "settings") return <SettingsIcon className="h-4 w-4" />;
  if (icon === "grid") return <GridIcon className="h-4 w-4" />;
  if (icon === "shield") return <ShieldCheckIcon className="h-4 w-4" />;
  return <ZapIcon className="h-4 w-4" />;
}

export function ServicesSection() {
  const { servicesSection } = siteConfig;

  return (
    <section
      id="services"
      className="scroll-mt-28 bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="animate-tracking-settle font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            {servicesSection.eyebrow}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            <MaskedWords text={servicesSection.title} />
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {servicesSection.items.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 70}>
              <Link
                href={`/contact?service=${service.id}`}
                className="group relative flex h-full flex-col rounded-none border border-border bg-background transition-all duration-200 hover:-translate-y-1 hover:border-primary/60 hover:shadow-md"
              >
                <CornerBrackets />
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Sharp overlapping square icon badge */}
                <div className="relative -mt-5 flex justify-center">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-background bg-primary text-primary-foreground shadow-sm">
                    <ServiceIcon icon={service.icon} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 pt-3 text-center">
                  <div>
                    <h3 className="text-sm font-bold text-foreground group-hover:text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <p className="mt-3 font-mono text-[11px] font-semibold text-primary">
                    {service.priceFrom}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href={servicesSection.ctaHref}
            className="inline-flex h-10 items-center justify-center rounded-none bg-primary px-6 text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {servicesSection.ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
