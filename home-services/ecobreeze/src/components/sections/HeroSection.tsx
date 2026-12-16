import Image from "next/image";
import Link from "next/link";
import { CheckIcon, EcoBadgeIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative w-full overflow-hidden bg-hero-surface">
      {/* Background AC photo */}
      <div className="relative h-[460px] w-full sm:h-[530px] lg:h-[590px]">
        <Image
          src={hero.imageSrc}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Animated subtle cool-air breeze shimmer flowing from the AC */}
        <div
          aria-hidden="true"
          className="animate-breeze pointer-events-none absolute inset-x-0 top-24 bottom-12 mx-auto max-w-3xl bg-gradient-to-b from-cyan-100/25 via-emerald-50/20 to-transparent blur-2xl"
        />

        {/* Soft gradient overlay so text remains crisp in light & dark mode */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/25 to-background/85 dark:from-background/35 dark:via-background/60 dark:to-background/95"
        />

        {/* Hero text overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-end px-4 pb-16 text-center sm:px-6 sm:pb-24 lg:px-8">
          <div className="animate-hero-up inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-card/90 px-3.5 py-1 text-xs font-semibold text-primary shadow-2xs backdrop-blur-xs">
            <EcoBadgeIcon className="h-3.5 w-3.5" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="animate-hero-up mt-3 text-4xl font-bold tracking-tight text-foreground drop-shadow-2xs sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="animate-hero-up-delay-1 mt-3 max-w-xl text-base font-medium text-foreground/85 sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="animate-hero-up-delay-2 mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={hero.ctaHref}
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-md active:translate-y-0 active:scale-95"
            >
              {hero.ctaLabel}
            </Link>
            <Link
              href={hero.secondaryHref}
              className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card/90 px-6 text-sm font-semibold text-foreground shadow-2xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-card active:scale-95"
            >
              {hero.secondaryLabel}
            </Link>
          </div>

          <div className="animate-hero-up-delay-2 mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-foreground/80">
            {hero.highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-primary" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Curved white bottom wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mt-12 w-full overflow-hidden leading-none sm:-mt-16"
      >
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path
            d="M0,24 C380,86 1060,86 1440,24 L1440,84 L0,84 Z"
            fill="var(--background)"
          />
        </svg>
      </div>
    </section>
  );
}
