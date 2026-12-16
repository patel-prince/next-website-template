import Link from "next/link";
import { CalendarIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function MobileActionBar() {
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div
      role="region"
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={telHref}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-none border border-border bg-surface px-3 text-xs font-bold tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <PhoneIcon className="h-3.5 w-3.5 text-primary" />
          <span>CALL NOW</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-none bg-primary px-3 text-xs font-bold tracking-wider text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <CalendarIcon className="h-3.5 w-3.5" />
          <span>BOOK NOW</span>
        </Link>
      </div>
    </div>
  );
}
