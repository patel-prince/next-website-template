import Link from "next/link";
import { PhoneIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--card-bg)]/95 p-2 shadow-lg backdrop-blur-md md:hidden">
      <a
        href={SITE.phoneHref}
        className="mr-1.5 flex items-center justify-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase"
      >
        <PhoneIcon className="h-4 w-4 text-[var(--brand-ink)]" />
        <span>Call Us</span>
      </a>
      <Link
        href="/contact"
        className="ml-1.5 flex items-center justify-center bg-[var(--brand-accent)] py-3 text-xs font-bold tracking-wider text-white uppercase"
      >
        Get a Quote →
      </Link>
    </div>
  );
}
