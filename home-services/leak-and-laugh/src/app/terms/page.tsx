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
        All plumbing, bathroom remodeling, and excavation estimates provided by{" "}
        {SITE.brandName} are subject to on-site inspection and scope
        confirmation prior to work beginning.
      </p>
    </section>
  );
}
