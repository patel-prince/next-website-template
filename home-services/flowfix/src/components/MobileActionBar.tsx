import Link from "next/link";
import { CalendarIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function MobileActionBar() {
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div
      role="region"
      aria-label="Quick emergency actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={telHref}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary"
        >
          <PhoneIcon className="h-3.5 w-3.5 text-primary" />
          <span>Call 24/7</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>Book Plumber</span>
        </Link>
      </div>
    </div>
  );
}
