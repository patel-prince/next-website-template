import Link from "next/link";
import {
  ClockIcon,
  FaxIcon,
  LeakLaughLogoMark,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { FOOTER_LINKS, SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]">
      {/* Main Info Footer */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:grid-cols-12">
        {/* Brand Block */}
        <div className="flex items-center gap-3 md:col-span-4">
          <LeakLaughLogoMark className="h-12 w-16 shrink-0" />
          <div>
            <p className="font-display text-xl font-bold text-[var(--brand-primary)]">
              {SITE.brandName}
            </p>
            <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              {SITE.brandTagline}
            </p>
          </div>
        </div>

        {/* Hours, Address, Phone, Email */}
        <div className="grid grid-cols-1 gap-3 text-xs text-[var(--text-muted)] sm:grid-cols-2 md:col-span-5">
          <div className="flex items-center gap-2">
            <ClockIcon className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
            <span>{SITE.hours}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
            <span>{SITE.address}</span>
          </div>
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 hover:text-[var(--brand-primary)]"
          >
            <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <div className="flex items-center gap-2">
            <FaxIcon className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
            <span>{SITE.faxDisplay}</span>
          </div>
          <a
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2 hover:text-[var(--brand-primary)] sm:col-span-2"
          >
            <MailIcon className="h-3.5 w-3.5 shrink-0 text-[var(--brand-primary)]" />
            <span>{SITE.email}</span>
          </a>
        </div>

        {/* Right Trust Emblem */}
        <div className="flex items-center justify-start gap-2.5 md:col-span-3 md:justify-end">
          <div className="flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5">
            <ShieldCheckIcon className="h-7 w-7 text-[var(--brand-primary)]" />
            <div className="text-left leading-tight">
              <span className="block text-[11px] font-extrabold tracking-wide text-[var(--text-primary)] uppercase">
                Licensed & Insured
              </span>
              <span className="block text-[10px] text-[var(--text-muted)]">
                {SITE.licenseNumber}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dark Legal Bar */}
      <div className="bg-[var(--bg-footer-bar)] py-3.5 text-[11px] text-white/75">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <p>
            © {SITE.copyrightYear} {SITE.brandName} Plumbing.{" "}
            {SITE.licenseNumber}
          </p>
          <div className="flex items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-semibold tracking-wider uppercase transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
