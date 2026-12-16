import { StarIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { siteConfig } from "@/data/site";

export function TestimonialsSection() {
  return (
    <section className="border-t border-border bg-muted/45 px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Homeowner Reviews
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Breathe the difference after one visit
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item, index) => (
            <Reveal key={item.author} delayMs={index * 90}>
              <SpotlightCard className="h-full p-6 shadow-2xs hover:-translate-y-1 hover:shadow-md">
                <figure className="flex h-full flex-col justify-between">
                  <div>
                    <div
                      className="flex items-center gap-1 text-primary"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarIcon
                          key={starIdx}
                          className="h-4 w-4 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-6 text-foreground">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <div className="text-xs font-bold text-foreground">
                        {item.author}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {item.neighborhood}
                      </div>
                    </div>
                    <span className="rounded-full bg-mint-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      {item.service}
                    </span>
                  </figcaption>
                </figure>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
