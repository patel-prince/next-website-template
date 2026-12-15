import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
};

export default function PrivacyPage() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs text-muted-foreground">
          Last updated: {siteConfig.legal.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
          {siteConfig.legal.privacySections.map((section) => (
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
            Questions? Contact us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-semibold text-primary hover:underline"
            >
              {siteConfig.email}
            </a>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-primary hover:underline"
            >
              submit an inquiry
            </Link>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
