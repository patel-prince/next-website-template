import {
  ChatIcon,
  CompassIcon,
  HardHatIcon,
  HomeIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { PROCESS_NODES } from "@/data/site";

const STEP_ICONS = {
  "01": ChatIcon,
  "02": CompassIcon,
  "03": HardHatIcon,
  "04": HomeIcon,
} as const;

export function ProcessAndCraftSection() {
  return (
    <section
      id="process"
      className="bg-[var(--bg-page)] pb-16"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-sm">
            {/* Top Precision Execution Split */}
            <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h2
                  id="process-heading"
                  className="font-serif text-3xl font-bold text-[var(--text-primary)]"
                >
                  Precision Execution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                  Thoughtful planning, millimeter-accurate timber joinery, and
                  dependable weatherproofing — built from the rafters up.
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] md:col-span-7">
                <img
                  src="/images/joinery-beam.svg"
                  alt="Precision timber joinery beam with galvanized steel bracket"
                  className="h-44 w-full object-cover sm:h-52"
                />
              </div>
            </div>

            {/* 4-Step Curved Process Timeline */}
            <div className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 px-6 py-10 sm:px-10">
              <svg
                viewBox="0 0 1000 120"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-1/2 hidden w-[calc(100%-5rem)] -translate-y-1/2 lg:block"
              >
                <path
                  d="M60 60 C 180 10, 280 110, 400 60 C 520 10, 620 110, 740 60 C 830 25, 900 45, 940 60"
                  stroke="var(--brand-accent)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeOpacity="0.45"
                />
              </svg>
              <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS_NODES.map((node) => {
                  const Icon =
                    STEP_ICONS[node.step as keyof typeof STEP_ICONS] ??
                    HomeIcon;
                  return (
                    <div
                      key={node.step}
                      className="card-lift flex flex-col items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--card-bg)] p-5 text-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--brand-ink)] shadow-xs">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="mt-3 text-[10px] font-bold tracking-[0.2em] text-[var(--brand-ink)] uppercase">
                        Step {node.step}
                      </span>
                      <h3 className="mt-1 font-serif text-lg font-bold text-[var(--text-primary)]">
                        {node.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {node.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
