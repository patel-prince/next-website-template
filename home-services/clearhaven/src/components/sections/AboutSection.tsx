import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal } from "@/components/Reveal";
import { TRUSTED_BRANDS } from "@/data/site";

const STATS = [
  { target: 18, suffix: "+", label: "Years Roofing Experience" },
  { target: 3400, suffix: "+", label: "Roofs Replaced" },
  { target: 130, suffix: " MPH", label: "Wind Uplift Rating" },
  { target: 50, suffix: " Yr", label: "Material Warranty" },
];

export function AboutSection() {
  const marquee = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];

  return (
    <section
      id="about"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
              Why Clearhaven
            </p>
            <h2
              id="about-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              Craftsmanship Without Shortcuts
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              Clearhaven was built on a simple standard: never cover up rotten
              decking, never rush flashing details, and leave every driveway
              cleaner than we found it. Our factory-certified crews install
              complete manufacturer systems backed in writing.
            </p>
          </div>
        </Reveal>

        {/* Animated Roll-Up Stats */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-5 text-center"
            >
              <p className="font-display text-3xl font-extrabold text-[var(--brand-ink)]">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Certified Manufacturer Marquee */}
        <div className="group mt-10 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] px-6 py-5">
          <p className="text-center text-[11px] font-extrabold tracking-[0.18em] text-[var(--text-muted)] uppercase">
            Certified Roofing Systems & Weatherproofing Components
          </p>
          <div className="relative mt-4 overflow-hidden">
            <div className="animate-brand-marquee items-center gap-12">
              {marquee.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="font-display text-sm font-extrabold tracking-widest text-[var(--text-primary)]/80 transition hover:text-[var(--brand-ink)]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
