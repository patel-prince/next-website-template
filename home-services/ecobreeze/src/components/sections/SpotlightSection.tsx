import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function SpotlightSection() {
  const { spotlight } = siteConfig;

  return (
    <section className="px-4 pt-2 pb-14 sm:px-6 lg:px-8">
      <Reveal>
        <div className="group mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-border bg-mint-soft shadow-xs transition-shadow duration-300 hover:shadow-md md:grid-cols-2">
          <div className="flex flex-col items-start justify-center p-8 sm:p-12">
            <span className="rounded-full bg-card px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary shadow-2xs">
              {spotlight.badge}
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {spotlight.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">
              {spotlight.description}
            </p>
            <ul className="mt-4 space-y-2">
              {spotlight.checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-foreground sm:text-sm"
                >
                  <CheckIcon className="h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href={spotlight.ctaHref}
              className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-primary px-7 text-xs font-semibold text-primary-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-sm active:translate-y-0 active:scale-95 sm:text-sm"
            >
              {spotlight.ctaLabel}
            </Link>
          </div>

          <div className="relative min-h-[260px] overflow-hidden sm:min-h-[340px]">
            <Image
              src={spotlight.imageSrc}
              alt={spotlight.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
