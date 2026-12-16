import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE.brandName}`,
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {SITE.brandName} collects only the contact details you provide when
        requesting an estimate or scheduling service. We never sell or share
        your personal information with third-party marketers.
      </p>
    </section>
  );
}
