import Image from "next/image";
import Link from "next/link";
import { CheckCircleIcon, GridActionIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function PricingSection() {
  const { pricingSection } = siteConfig;

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-72 max-w-3xl rounded-full bg-primary/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface/90 p-6 sm:p-10">
            <div className="text-center">
              <p className="font-mono text-xs text-muted-foreground">
                {pricingSection.tag}
              </p>
              <h2 className="mx-auto mt-2 max-w-md text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {pricingSection.title}
              </h2>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {pricingSection.tiers.map((tier) => (
                <div
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    tier.popular
                      ? "border-primary/60 bg-background shadow-[0_12px_40px_rgba(217,78,26,0.12)]"
                      : "border-border bg-background/75"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-medium text-foreground">
                        {tier.name}
                      </h3>
                      {tier.badgeText && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                          {tier.badgeText}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="text-xs text-muted-foreground">
                        From
                      </span>
                      <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        ${tier.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[11px] leading-4 text-muted-foreground">
                      {tier.disclaimer}
                    </p>

                    <p className="mt-5 text-[11px] font-medium text-muted-foreground">
                      Includes:
                    </p>
                    <ul className="mt-2.5 space-y-2.5 border-t border-border pt-3">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs text-foreground/90"
                        >
                          <CheckCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-glow" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?service=${tier.id}`}
                    className={`mt-7 inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
                      tier.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                        : "border border-border bg-surface text-foreground hover:border-primary/50"
                    }`}
                  >
                    <GridActionIcon className="h-3.5 w-3.5" />
                    <span>{tier.ctaLabel}</span>
                  </Link>
                </div>
              ))}
            </div>

            {/* Commercial proposal card */}
            <div className="mt-5 flex flex-col justify-between gap-6 rounded-xl border border-border bg-background/80 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-md">
                <h3 className="text-lg font-medium text-foreground sm:text-xl">
                  {pricingSection.commercialCard.title}
                </h3>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {pricingSection.commercialCard.description}
                </p>
                <Link
                  href={pricingSection.commercialCard.ctaHref}
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary/50"
                >
                  <GridActionIcon className="h-3.5 w-3.5 text-primary-glow" />
                  <span>{pricingSection.commercialCard.ctaLabel}</span>
                </Link>
              </div>

              <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface p-3">
                <Image
                  src={pricingSection.commercialCard.imageSrc}
                  alt={pricingSection.commercialCard.imageAlt}
                  width={130}
                  height={130}
                  className="h-28 w-28 object-contain"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
