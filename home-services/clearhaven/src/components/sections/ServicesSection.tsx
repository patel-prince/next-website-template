import Link from "next/link";
import {
  CheckIcon,
  LayersIcon,
  WindIcon,
  WrenchIcon,
} from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { RoofColorPicker } from "@/components/RoofColorPicker";
import { MATERIAL_COMPARISON, ROOFING_SERVICES } from "@/data/site";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-extrabold tracking-[0.18em] text-[var(--brand-ink)] uppercase">
              Engineered Weather Defense
            </p>
            <h2
              id="services-heading"
              className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              Complete Roofing Systems & Repair Services
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Every Clearhaven roof combines tear-off deck inspection, synthetic
              underlayment, ice-and-water shielding, and balanced ridge
              ventilation.
            </p>
          </div>
        </Reveal>

        {/* 4 Detailed Roofing Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ROOFING_SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 70}>
              <article className="card-sheen flex h-full flex-col justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--brand-ink)] uppercase">
                      <LayersIcon className="h-4 w-4" />
                      <span>{service.turnaround}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-xs border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                      <WindIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
                      <span>{service.windRating}</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-ink)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[var(--brand-ink)] uppercase hover:underline"
                  >
                    <WrenchIcon className="h-3.5 w-3.5" />
                    <span>Request {service.title} Quote →</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Material Comparison Table */}
        <Reveal delayMs={100}>
          <div className="mt-12 overflow-hidden rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)]">
            <div className="border-b border-[var(--border-subtle)] px-6 py-4">
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Roofing Material Comparison Guide
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--bg-elevated)] text-xs font-bold tracking-wider text-[var(--text-muted)] uppercase">
                  <tr>
                    <th className="px-6 py-3.5">System</th>
                    <th className="px-6 py-3.5">Lifespan</th>
                    <th className="px-6 py-3.5">Wind / Impact</th>
                    <th className="px-6 py-3.5">Warranty</th>
                    <th className="px-6 py-3.5">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {MATERIAL_COMPARISON.map((row) => (
                    <tr
                      key={row.material}
                      className="hover:bg-[var(--bg-surface)]"
                    >
                      <td className="px-6 py-3.5 font-bold text-[var(--text-primary)]">
                        {row.material}
                      </td>
                      <td className="px-6 py-3.5 text-[var(--brand-ink)] font-semibold">
                        {row.lifespan}
                      </td>
                      <td className="px-6 py-3.5 text-[var(--text-muted)]">
                        {row.windRating}
                      </td>
                      <td className="px-6 py-3.5 text-[var(--text-muted)]">
                        {row.warranty}
                      </td>
                      <td className="px-6 py-3.5 text-[var(--text-muted)]">
                        {row.bestFor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={140}>
          <RoofColorPicker />
        </Reveal>
      </div>
    </section>
  );
}
