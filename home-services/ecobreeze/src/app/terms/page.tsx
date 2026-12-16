import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
          {siteConfig.legal.termsSections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-base font-bold text-foreground">
                {section.heading}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}

          <div className="border-t border-border pt-5 text-xs text-muted-foreground">
            Need help with an existing booking?{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary hover:underline"
            >
              Reach our team
            </Link>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
