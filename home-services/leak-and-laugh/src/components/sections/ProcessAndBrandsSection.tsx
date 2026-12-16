import { Reveal } from "@/components/Reveal";
import { PROCESS_STEPS, TRUSTED_BRANDS } from "@/data/site";

export function ProcessAndBrandsSection() {
  const marqueeBrands = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];

  return (
    <section
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-14"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.16em] text-[var(--brand-primary)] uppercase">
              Simple, Stress-Free Service
            </p>
            <h2
              id="process-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              How Leak & Laugh Works
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 80}>
              <div className="card-sheen h-full rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-primary)] text-xs font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Smooth Hover-Pausing Brand Marquee Strip */}
        <div className="group mt-10 overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-5">
          <p className="text-center text-[11px] font-extrabold tracking-[0.18em] text-[var(--text-muted)] uppercase">
            Trusted Fixtures & Water Heater Brands We Service & Install
          </p>
          <div className="relative mt-4 overflow-hidden">
            <div className="animate-brand-marquee items-center gap-12">
              {marqueeBrands.map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="font-display text-sm font-bold tracking-widest text-[var(--text-primary)]/75 transition hover:text-[var(--brand-primary)]"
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
