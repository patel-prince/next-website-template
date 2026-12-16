"use client";

import { useEffect, useState } from "react";
import {
  AwardIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  DollarIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StarIcon,
  WrenchIcon,
} from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { siteConfig, type WhyItem } from "@/data/site";

function WhyIcon({ icon }: { icon: WhyItem["icon"] }) {
  if (icon === "clock") return <ClockIcon className="h-4 w-4" />;
  if (icon === "dollar") return <DollarIcon className="h-4 w-4" />;
  if (icon === "award") return <AwardIcon className="h-4 w-4" />;
  return <MapPinIcon className="h-4 w-4" />;
}

export function TrustWhySection() {
  const { reviewsBanner, whyChoose } = siteConfig;
  const reviews = reviewsBanner.reviews;
  const [activeReview, setActiveReview] = useState(0);
  const [paused, setPaused] = useState(false);
  const telHref = `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (paused || prefersReducedMotion || reviews.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveReview((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reviews.length]);

  const current = reviews[activeReview] ?? reviews[0];

  return (
    <section
      id="reviews"
      className="scroll-mt-24 border-b border-border bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Trust & Review Carousel Strip */}
        <Reveal>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="grid gap-6 rounded-sm border border-border bg-surface p-6 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-3">
              <p className="font-mono text-xs font-bold tracking-wider text-foreground">
                {reviewsBanner.ratingLabel}
              </p>
              <div
                className="mt-2 flex items-center gap-1 text-primary"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 fill-primary" />
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {reviewsBanner.ratingSub}
              </p>
            </div>

            <div className="border-y border-border py-4 lg:col-span-5 lg:border-x lg:border-y-0 lg:px-6 lg:py-0">
              <blockquote className="min-h-[76px] text-sm leading-6 text-foreground">
                <p className="font-serif italic">{current.quote}</p>
              </blockquote>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-semibold text-primary">
                    — {current.author}
                  </p>
                  <p className="font-mono text-[10px] text-muted-foreground">
                    {current.suburb}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() =>
                      setActiveReview(
                        (prev) => (prev - 1 + reviews.length) % reviews.length
                      )
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <ChevronLeftIcon className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() =>
                      setActiveReview((prev) => (prev + 1) % reviews.length)
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <ChevronRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-4">
              <div className="flex items-start gap-2.5">
                <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-mono text-[11px] font-bold text-foreground">
                    LICENSED PLUMBER
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {siteConfig.licenseNumber}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-mono text-[11px] font-bold text-foreground">
                    FULLY INSURED
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Your home is in safe hands.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Why Choose BLUETAP */}
        <div id="why-us" className="scroll-mt-24">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
                  <MaskedWords text={whyChoose.title} />
                </h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {whyChoose.items.map((item) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-surface text-primary">
                        <WhyIcon icon={item.icon} />
                      </span>
                      <div>
                        <h3 className="font-mono text-xs font-bold tracking-wider text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <SpotlightCard highlighted className="p-6 lg:col-span-4">
                <div className="flex items-start gap-3">
                  <WrenchIcon className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-mono text-xs font-bold tracking-wider text-foreground uppercase">
                      {whyChoose.ctaBox.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {whyChoose.ctaBox.subtitle}
                    </p>
                    <a
                      href={telHref}
                      className="mt-4 inline-flex items-center gap-2 font-mono text-sm font-bold text-primary hover:underline"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>{siteConfig.phone}</span>
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
