import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { REMODELING_SECTION } from "@/data/site";

export function RemodelingBandSection() {
  return (
    <section
      id="remodeling"
      className="bg-[var(--bg-slate-band)] py-14 text-white"
      aria-labelledby="remodeling-heading"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <div className="overflow-hidden rounded-xs border-4 border-white/15 bg-white shadow-lg">
            <img
              src="/images/bathroom-remodel.jpg"
              alt="Freshly remodeled tiled bathroom with walk-in glass shower and vanity"
              className="h-56 w-full object-cover sm:h-64"
            />
          </div>
        </Reveal>

        <Reveal delayMs={100} className="md:col-span-7">
          <h2
            id="remodeling-heading"
            className="text-base font-extrabold tracking-[0.12em] text-white uppercase sm:text-lg"
          >
            {REMODELING_SECTION.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            {REMODELING_SECTION.body}
          </p>
          <div className="mt-5">
            <Link
              href={REMODELING_SECTION.ctaHref}
              className="inline-flex items-center rounded-xs border border-white/40 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-white hover:text-[#2d3136]"
            >
              {REMODELING_SECTION.ctaLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
