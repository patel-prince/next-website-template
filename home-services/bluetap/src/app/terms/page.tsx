import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="font-mono text-xs text-primary">
        Last updated {siteConfig.legal.lastUpdated}
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-foreground">
        Terms of Service
      </h1>
      <div className="mt-8 space-y-6">
        {siteConfig.legal.termsSections.map((sec) => (
          <section
            key={sec.heading}
            className="rounded-sm border border-border bg-surface p-6"
          >
            <h2 className="font-mono text-sm font-bold text-foreground uppercase">
              {sec.heading}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
