import Link from "next/link";
import { SpotlightSurface } from "@/components/SpotlightSurface";
import { CTA_BANNER } from "@/data/site";

export function CtaBannerSection() {
  return (
    <section aria-label="Contact call to action">
      <SpotlightSurface
        className="bg-[var(--brand-primary)] py-12 text-center text-white"
        glowColor="rgba(255, 255, 255, 0.18)"
      >
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-sm font-semibold sm:text-base">
            {CTA_BANNER.lineOne}
          </p>
          <p className="mt-1 text-sm font-semibold sm:text-base">
            {CTA_BANNER.lineTwo}
          </p>

          <div className="mt-6">
            <Link
              href={CTA_BANNER.buttonHref}
              className="inline-flex items-center justify-center rounded-xs bg-white px-7 py-3 text-xs font-extrabold tracking-wider text-[var(--brand-primary)] uppercase shadow-sm transition hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-md"
            >
              {CTA_BANNER.buttonLabel}
            </Link>
          </div>
        </div>
      </SpotlightSurface>
    </section>
  );
}
