import Link from "next/link";
import { CheckIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function PricingSection() {
  const { pricingSection } = siteConfig;

  return (
    <section
      id="pricing"
      className="scroll-mt-28 bg-background px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            {pricingSection.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {pricingSection.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pricingSection.tiers.map((tier, idx) => (
            <Reveal key={tier.id} delayMs={idx * 80}>
              <div
                className={`flex h-full flex-col justify-between rounded-lg border p-6 transition-all duration-200 hover:-translate-y-1 ${
                  tier.popular
                    ? "border-primary bg-surface shadow-md ring-1 ring-primary"
                    : "border-border bg-surface"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground">
                      {tier.name}
                    </h3>
                    {tier.popular && (
                      <span className="rounded-md bg-primary px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary-foreground uppercase">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    {tier.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5 border-y border-border py-4">
                    <span className="text-3xl font-bold tracking-tight text-foreground">
                      ${tier.price}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      / {tier.unit}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-foreground"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${tier.id}`}
                  className={`mt-6 inline-flex h-10 items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                    tier.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
