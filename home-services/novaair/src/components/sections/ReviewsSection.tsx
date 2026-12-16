import { CornerBrackets } from "@/components/CornerBrackets";
import { StarIcon } from "@/components/Icons";
import { MaskedWords } from "@/components/KineticText";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/data/site";

export function ReviewsSection() {
  const { reviewsSection } = siteConfig;

  return (
    <section
      id="reviews"
      className="scroll-mt-28 border-t border-border bg-background px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="animate-tracking-settle font-mono text-xs font-semibold tracking-widest text-primary uppercase">
            {reviewsSection.eyebrow}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-foreground uppercase sm:text-4xl">
            <MaskedWords text={reviewsSection.title} />
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviewsSection.items.map((review, index) => (
            <Reveal key={review.author} delayMs={index * 80}>
              <figure className="group relative flex h-full flex-col justify-between rounded-none border border-border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/60">
                <CornerBrackets />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-primary"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarIcon
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-primary"
                        />
                      ))}
                    </div>
                    <span className="rounded-none bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground uppercase">
                      {review.service}
                    </span>
                  </div>
                  <blockquote className="mt-4 text-xs leading-6 text-foreground sm:text-sm">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 border-t border-border pt-3">
                  <p className="text-xs font-extrabold text-foreground">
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
