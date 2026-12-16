import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE.brandName}`,
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
        All {SITE.brandName} roofing proposals and material warranties are
        confirmed in writing following an on-site or drone roof inspection.
      </p>
    </section>
  );
}
