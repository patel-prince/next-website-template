import Link from "next/link";
import { siteConfig } from "@/data/site";
import { BlueTapLogoMark, ClockIcon, MailIcon, PhoneIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BlueTapLogoMark className="h-8 w-8" />
              <span className="text-sm font-bold tracking-wider text-foreground">
                {siteConfig.name}
              </span>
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
              <ClockIcon className="h-3.5 w-3.5 text-primary" />
              <span>{siteConfig.serviceHours}</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="h-3.5 w-3.5 text-primary" />
              <span>{siteConfig.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-3.5 w-3.5 text-primary" />
              <span>{siteConfig.email}</span>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              BOOK A PLUMBER
            </Link>
            <p className="mt-3 text-[11px] text-muted-foreground">
              {siteConfig.licenseNumber} · Fully Insured
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
