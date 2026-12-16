import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs text-primary-glow">Legal</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          {siteConfig.legal.termsSections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-semibold text-foreground">
                {section.heading}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
