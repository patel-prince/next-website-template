import Image from "next/image";
import Link from "next/link";
import {
  GridActionIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  StarIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { siteConfig } from "@/data/site";

export function ProofStripSection() {
  const { proofSection } = siteConfig;

  return (
    <section
      id="proof"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-72 max-w-3xl rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface/90 p-6 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs text-muted-foreground">
                  {proofSection.tag}
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  {proofSection.title}
                </h2>
              </div>
            </div>

            {/* Bento row 1 */}
            <div className="mt-10 grid gap-4 md:grid-cols-12">
              <SpotlightCard className="p-6 md:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
                    <StarIcon className="h-4 w-4 fill-primary text-primary" />
                    <span>{proofSection.rating.value}</span>
                  </div>
                  <p className="mt-2 max-w-md text-xs leading-5 text-muted-foreground">
                    {proofSection.rating.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {proofSection.rating.reviewers.map((initials) => (
                    <span
                      key={initials}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated font-mono text-xs font-semibold text-foreground"
                    >
                      {initials}
                    </span>
                  ))}
                  <span className="ml-2 text-xs text-muted-foreground">
                    +605 verified invoices
                  </span>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6 md:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-primary-glow">
                    {proofSection.coverage.value}
                  </span>
                  <ShieldCheckIcon className="h-5 w-5 text-primary-glow" />
                </div>
                <p className="mt-10 text-xs leading-5 text-muted-foreground">
                  {proofSection.coverage.description}
                </p>
              </SpotlightCard>
            </div>

            {/* Bento row 2 */}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <SpotlightCard className="p-6">
                <div className="flex h-32 items-center justify-center rounded-lg border border-border/80 bg-surface p-2">
                  <Image
                    src={proofSection.units.imageSrc}
                    alt={proofSection.units.imageAlt}
                    width={160}
                    height={120}
                    className="h-28 w-auto object-contain"
                  />
                </div>
                <div className="mt-5">
                  <h3 className="text-base font-semibold text-foreground">
                    {proofSection.units.value}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {proofSection.units.description}
                  </p>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {proofSection.partners.value}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {proofSection.partners.description}
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2">
                  {proofSection.partners.brands.map((brand) => (
                    <div
                      key={brand}
                      className="rounded-lg border border-border bg-surface px-3 py-2 text-center font-mono text-xs font-medium text-muted-foreground"
                    >
                      {brand}
                    </div>
                  ))}
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {proofSection.emergency.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {proofSection.emergency.description}
                  </p>
                </div>

                <div className="my-5 flex justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-inner">
                    <ShieldAlertIcon className="h-6 w-6 text-primary-glow" />
                  </span>
                </div>

                <Link
                  href={proofSection.emergency.ctaHref}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  <GridActionIcon className="h-3.5 w-3.5" />
                  <span>{proofSection.emergency.ctaLabel}</span>
                </Link>
              </SpotlightCard>
            </div>

            {/* Verified customer testimonials */}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {proofSection.testimonials.map((item) => (
                <SpotlightCard key={item.author} className="p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-primary"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <StarIcon
                            key={i}
                            className="h-3.5 w-3.5 fill-primary"
                          />
                        ))}
                      </div>
                      <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {item.serviceTag}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-foreground/90">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-4 border-t border-border/80 pt-3">
                    <p className="text-xs font-semibold text-foreground">
                      {item.author}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {item.role}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
