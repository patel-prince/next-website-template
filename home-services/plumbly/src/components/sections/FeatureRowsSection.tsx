import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function FeatureRowsSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-background px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        {siteConfig.featureRows.map((row) => (
          <Reveal key={row.id}>
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div
                className={`lg:col-span-6 ${row.reverse ? "lg:order-2" : ""}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                  <Image
                    src={row.imageSrc}
                    alt={row.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 ${row.reverse ? "lg:order-1" : ""}`}
              >
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
                  {row.title}
                </h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground sm:text-base">
                  {row.description}
                </p>
                <Link
                  href={`/contact?service=${row.id}`}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-full bg-olive px-6 text-xs font-bold tracking-wider text-olive-foreground transition-colors hover:bg-olive-hover"
                >
                  {row.ctaLabel}
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
