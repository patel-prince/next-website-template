import Link from "next/link";
import {
  BrightSkyLogoMark,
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
            <BrightSkyLogoMark className="h-8 w-12 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
                {SITE.brandName}
              </p>
              <p className="text-[10px] font-bold tracking-[0.2em] text-[var(--text-muted)] uppercase">
                {SITE.brandTagline}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Architectural slate, clay tile, flat EPDM/zinc roofs, and daylight
            skylights crafted for lasting protection.
          </p>
        </div>

        <div className="space-y-2.5 text-xs text-[var(--text-muted)] md:col-span-4">
          <p className="font-bold tracking-widest text-[var(--text-primary)] uppercase">
            Contact & Survey Desk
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
          <p className="font-bold tracking-widest text-[var(--text-primary)] uppercase">
            Explore
          </p>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/#projects" className="hover:text-[var(--brand-ink)]">
              Selected Work
            </Link>
            <Link href="/#services" className="hover:text-[var(--brand-ink)]">
              12 Roofing Services
            </Link>
            <Link href="/#estimator" className="hover:text-[var(--brand-ink)]">
              Roof Estimator
            </Link>
            <Link href="/#about" className="hover:text-[var(--brand-ink)]">
              Craft & Warranty
            </Link>
            <Link href="/contact" className="hover:text-[var(--brand-ink)]">
              Get a Quote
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
            © {SITE.copyrightYear} {SITE.brandName}. {SITE.licenseNumber}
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
