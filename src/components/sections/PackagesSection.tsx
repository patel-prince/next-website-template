import Link from "next/link";
import { CheckIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function PackagesSection() {
  const { packagesSection } = siteConfig;

  return (
    <section id="packages" className="scroll-mt-28 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {packagesSection.title}
          </h2>
          <p className="mt-2.5 text-sm text-muted-foreground sm:text-base">
            {packagesSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {packagesSection.packages.map((pkg, index) => (
            <Reveal key={pkg.id} delayMs={index * 100}>
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                  pkg.popular
                    ? "border-primary bg-mint-soft/60 shadow-sm ring-1 ring-primary"
                    : "border-border bg-card"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-foreground">
                      {pkg.name}
                    </h3>
                    {pkg.popular && (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-foreground">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                    {pkg.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight text-foreground">
                      ${pkg.price}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {pkg.unit}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-border pt-4">
                    {pkg.features.map((feat) => (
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
                  href={`/contact?package=${pkg.id}`}
                  className={`mt-6 inline-flex h-9 items-center justify-center rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    pkg.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                      : "border border-border bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  {pkg.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
