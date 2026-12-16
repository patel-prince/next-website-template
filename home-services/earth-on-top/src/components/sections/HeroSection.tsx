import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { SITE } from "@/data/site";

export function HeroSection() {
  return (
    <section aria-label="Earth On Top hero">
      <SpotlightSurface className="relative bg-[var(--bg-page)] pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="animate-hero-word text-[10px] font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">
              {SITE.eyebrow}
            </p>
            <h1 className="animate-hero-word mt-3 font-serif text-4xl leading-[1.08] font-bold text-[var(--text-primary)] sm:text-5xl">
              {SITE.heroHeadline}{" "}
              <span className="block italic text-[var(--brand-ink)]">
                {SITE.heroHeadlineItalic}
              </span>
            </h1>
            <p
              style={{ animationDelay: "120ms" }}
              className="animate-hero-word mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]"
            >
              {SITE.heroDescription}
            </p>

            <div
              style={{ animationDelay: "220ms" }}
              className="animate-hero-word mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="btn-palette-warm inline-flex items-center gap-2 rounded-md px-5 py-3 text-xs font-semibold shadow-sm transition"
              >
                <span>Request a Quote</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] px-5 py-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--brand-accent)]"
              >
                Our Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-md">
              <img
                src="/images/hero-timber-roof.svg"
                alt="Carpenters and roofers installing slate roofing and copper gutters on a timber-framed home"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--bg-page)]/75 to-transparent"
              />
            </div>
          </div>
        </div>
      </SpotlightSurface>
    </section>
  );
}
