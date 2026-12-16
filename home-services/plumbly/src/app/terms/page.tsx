import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="font-mono text-xs text-olive">
        Last updated {siteConfig.legal.lastUpdated}
      </p>
      <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-foreground uppercase">
        Terms of Service
      </h1>
      <div className="mt-8 space-y-6">
        {siteConfig.legal.termsSections.map((sec) => (
          <section
            key={sec.heading}
            className="rounded-2xl border border-border bg-surface p-6"
          >
            <h2 className="text-base font-bold text-foreground">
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
