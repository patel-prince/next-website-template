import Link from "next/link";
import {
  ClearhavenLogoMark,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "@/components/Icons";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <ClearhavenLogoMark className="h-8 w-10 shrink-0" />
            <div>
              <p className="font-display text-lg font-extrabold text-[var(--text-primary)] uppercase">
                {SITE.brandName}
              </p>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                {SITE.brandTagline}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Precision residential & commercial roofing engineered for extreme
            wind, hail, and four-season weather protection.
          </p>
        </div>

        <div className="space-y-2.5 text-xs text-[var(--text-muted)] md:col-span-4">
          <p className="font-bold tracking-wider text-[var(--text-primary)] uppercase">
            Contact & Dispatch
          </p>
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 hover:text-[var(--brand-ink)]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2 hover:text-[var(--brand-ink)]"
          >
            <MailIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
            <span>{SITE.email}</span>
          </a>
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
            <span>{SITE.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
            <span>{SITE.hours}</span>
          </div>
        </div>

        <div className="space-y-2.5 text-xs text-[var(--text-muted)] md:col-span-4">
          <p className="font-bold tracking-wider text-[var(--text-primary)] uppercase">
            Quick Links
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/#services" className="hover:text-[var(--brand-ink)]">
              Roofing Systems
            </Link>
            <Link href="/#gallery" className="hover:text-[var(--brand-ink)]">
              Project Gallery
            </Link>
            <Link href="/#estimator" className="hover:text-[var(--brand-ink)]">
              Cost Estimator
            </Link>
            <Link href="/#about" className="hover:text-[var(--brand-ink)]">
              About Clearhaven
            </Link>
            <Link href="/contact" className="hover:text-[var(--brand-ink)]">
              Free Inspection
            </Link>
            <Link href="/privacy" className="hover:text-[var(--brand-ink)]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-4 text-[11px] text-[var(--text-muted)]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p>
            © {SITE.copyrightYear} {SITE.brandName} Roofing.{" "}
            {SITE.licenseNumber}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-[var(--text-primary)]">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)]">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-[var(--text-primary)]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
