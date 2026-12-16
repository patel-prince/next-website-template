import { StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ReviewsSection() {
  const { reviewsSection } = siteConfig;

  return (
    <section
      id="reviews"
      className="scroll-mt-28 border-t border-border bg-surface px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            {reviewsSection.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {reviewsSection.title}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviewsSection.items.map((review, idx) => (
            <Reveal key={review.author} delayMs={idx * 80}>
              <figure className="flex h-full flex-col justify-between rounded-lg border border-border bg-background p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-0.5 text-accent"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="h-3.5 w-3.5 fill-accent" />
                      ))}
                    </div>
                    <span className="rounded-md bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      {review.service}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-xs leading-6 text-foreground sm:text-sm">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-border pt-3">
                  <p className="text-xs font-bold text-foreground">
                    {review.author}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {review.location}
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
