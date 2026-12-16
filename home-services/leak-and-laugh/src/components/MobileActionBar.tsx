import Link from "next/link";
import { PhoneIcon } from "@/components/Icons";
import { SITE } from "@/data/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-[var(--border-subtle)] bg-[var(--card-bg)]/95 p-2 shadow-lg backdrop-blur-md md:hidden">
      <a
        href={SITE.phoneHref}
        className="mr-1.5 flex items-center justify-center gap-2 rounded-xs bg-[#1e2227] py-3 text-xs font-bold tracking-wider text-white uppercase"
      >
        <PhoneIcon className="h-4 w-4" />
        <span>Call Now</span>
      </a>
      <Link
        href="/contact"
        className="ml-1.5 flex items-center justify-center rounded-xs bg-[var(--brand-accent)] py-3 text-xs font-bold tracking-wider text-white uppercase"
      >
        Free Estimate
      </Link>
    </div>
  );
}
