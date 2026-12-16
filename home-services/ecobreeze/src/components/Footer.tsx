import Link from "next/link";
import { siteConfig } from "@/data/site";
import {
  ChatBubbleIcon,
  ClockIcon,
  LeafLogoIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-footer-bg text-footer-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 text-center sm:grid-cols-3 sm:text-left">
          {/* Left brand block */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-white"
            >
              <LeafLogoIcon className="h-6 w-6" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="mt-2 text-xs text-footer-muted">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 text-[11px] text-footer-muted/75">
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-start">
              {siteConfig.footer.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[11px] text-footer-muted/85 underline-offset-2 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Center hours & quick contact icons */}
          <div className="flex flex-col items-center justify-center">
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
              <ClockIcon className="h-4 w-4 text-emerald-400" />
              <span>Service Hours Available</span>
            </p>
            <p className="mt-1 text-xs text-footer-muted">
              {siteConfig.serviceHours}
            </p>
            <div className="mt-3.5 flex items-center gap-2.5">
              <a
                href={`tel:${siteConfig.phone}`}
                aria-label="Call EcoBreeze"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email EcoBreeze"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
              >
                <MailIcon className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/contact"
                aria-label="Book EcoBreeze online"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:text-white"
              >
                <ChatBubbleIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Right CTA */}
          <div className="flex flex-col items-center sm:items-end">
            <Link
              href={siteConfig.footer.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-sm active:translate-y-0 active:scale-95"
            >
              <ChatBubbleIcon className="h-3.5 w-3.5" />
              <span>{siteConfig.footer.ctaLabel}</span>
            </Link>
            <p className="mt-3 text-[11px] text-footer-muted/75">
              {siteConfig.footer.legalNote}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
