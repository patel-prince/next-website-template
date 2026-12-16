import Link from "next/link";
import { siteConfig } from "@/data/site";
import { ClockIcon, MailIcon, NovaAirLogoMark, PhoneIcon } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <NovaAirLogoMark className="h-8 w-8" />
              <span className="text-base font-extrabold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-5 text-white/75">
              {siteConfig.tagline}
            </p>
            <div className="mt-4 flex items-center gap-4 text-[11px] text-white/70">
              <span>
                &copy; {year} {siteConfig.name}
              </span>
              <Link href="/privacy" className="hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </div>
          </div>

          <div className="space-y-2 text-xs text-white/80">
            <p className="inline-flex items-center gap-2 font-semibold text-white">
              <ClockIcon className="h-3.5 w-3.5 text-sky-300" />
              <span>{siteConfig.serviceHours}</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon className="h-3.5 w-3.5 text-sky-300" />
              <span>{siteConfig.phone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="h-3.5 w-3.5 text-sky-300" />
              <span>{siteConfig.email}</span>
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-none bg-primary px-6 py-3 text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              BOOK APPOINTMENT
            </Link>
            <p className="mt-3 text-[11px] text-white/70">
              Licensed, Insured &amp; 100% Satisfaction Guarantee
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
