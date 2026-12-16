import Link from "next/link";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] py-5 text-xs text-[var(--text-muted)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
        <p className="font-serif font-bold text-[var(--text-primary)]">
          {SITE.brandName}
        </p>
        <p>
          © {SITE.copyrightYear} {SITE.brandName}. {SITE.licenseNumber}
        </p>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-[var(--text-primary)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[var(--text-primary)]">
            Terms
          </Link>
          <Link href="/contact" className="hover:text-[var(--text-primary)]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
