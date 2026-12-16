import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  ClockIcon,
  CoolfixLogoMark,
  GridActionIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground"
            >
              <CoolfixLogoMark className="h-7 w-7" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-5 text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <div className="mt-4 flex items-center gap-4 text-[11px] text-muted-foreground">
              <span>
                &copy; {year} {siteConfig.name}
              </span>
              <Link href="/privacy" className="hover:text-foreground">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground">
                Terms
              </Link>
            </div>
          </div>

          <div className="space-y-2 text-xs text-muted-foreground">
            <p className="inline-flex items-center gap-2 font-semibold text-foreground">
              <ClockIcon className="h-3.5 w-3.5 text-primary-glow" />
              <span>{siteConfig.serviceHours}</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="h-3.5 w-3.5 text-primary-glow" />
              <span>{siteConfig.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-3.5 w-3.5 text-primary-glow" />
              <span>{siteConfig.email}</span>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <GridActionIcon className="h-3.5 w-3.5" />
              <span>Book A Repair</span>
            </Link>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Licensed, Insured &amp; $20M Liability Covered
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
