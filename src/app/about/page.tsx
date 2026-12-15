import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${siteConfig.name} and our eco-friendly AC cleaning process.`,
};

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            About {siteConfig.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {about.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {about.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 rounded-2xl border border-border bg-mint-soft/70 p-7 md:grid-cols-2">
          {about.story.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-6 text-foreground/85">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Why Homeowners Trust Us
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {about.values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-base font-bold text-foreground">
                  {val.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            Meet Our Team
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {about.team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-card text-xs font-bold text-foreground">
                  {member.initials}
                </div>
                <h3 className="mt-3.5 text-base font-bold text-foreground">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-primary">
                  {member.role}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-mint-soft p-7 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              Ready for fresher indoor air?
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Book a mess-free, eco-friendly AC service visit in minutes.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Schedule Service
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}
