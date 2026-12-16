import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ShieldCheckIcon, StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { REVIEWS, TRUST_BADGES } from "@/data/site";

const STATS = [
  { target: 15, suffix: "+", label: "Years Serving Local Homes" },
  { target: 4800, suffix: "+", label: "Repairs & Remodels Done" },
  { target: 45, suffix: " min", label: "Average Dispatch Arrival" },
];

export function ReviewsSection() {
  return (
    <section
      className="bg-[var(--bg-page)] py-14 sm:py-16"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Trust Badges Strip */}
        <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-subtle)] pb-8 sm:grid-cols-4">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge}
              className="flex items-center justify-center gap-2 rounded-xs border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-3 text-center text-xs font-bold tracking-wide text-[var(--text-primary)] uppercase transition hover:border-[var(--brand-primary)]"
            >
              <ShieldCheckIcon className="h-4 w-4 shrink-0 text-[var(--brand-primary)]" />
              <span>{badge}</span>
            </div>
          ))}
        </div>

        {/* Animated Roll-Up Counters */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-6 text-center sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl font-bold text-[var(--brand-primary)]">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 text-center">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              Trusted Across Town
            </p>
            <h2
              id="reviews-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              What Local Homeowners & Businesses Say
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <Reveal key={review.name} delayMs={index * 80}>
              <article className="card-sheen flex h-full flex-col justify-between rounded-sm border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6 shadow-xs">
                <div>
                  <div
                    className="flex items-center gap-1 text-[var(--brand-accent)]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <StarIcon
                        key={starIdx}
                        className="h-4 w-4 fill-current"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3.5">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {review.neighborhood} •{" "}
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {review.service}
                    </span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
