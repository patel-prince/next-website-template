import { StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ReviewsSection() {
  const { reviewsSection } = siteConfig;

  return (
    <section
      id="reviews"
      className="scroll-mt-24 border-t border-border bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-semibold tracking-wider text-olive uppercase">
            {reviewsSection.eyebrow}
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            {reviewsSection.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviewsSection.items.map((review, idx) => (
            <Reveal key={review.author} delayMs={idx * 80}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xs transition-transform duration-200 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-olive"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarIcon
                          key={starIdx}
                          className="h-4 w-4 fill-olive"
                        />
                      ))}
                    </div>
                    <span className="rounded-full bg-surface-soft px-3 py-0.5 font-mono text-[10px] font-bold text-olive uppercase">
                      {review.service}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-sm leading-6 text-foreground">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-border pt-3">
                  <p className="text-xs font-bold text-foreground">
                    {review.author}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {review.neighborhood}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
