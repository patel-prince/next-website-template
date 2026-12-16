import Link from "next/link";
import { GridActionIcon, PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function MobileEmergencyBar() {
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div
      role="region"
      aria-label="Quick emergency actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={telHref}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50"
        >
          <PhoneIcon className="h-3.5 w-3.5 text-primary-glow" />
          <span>Call 24/7</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <GridActionIcon className="h-3.5 w-3.5" />
          <span>Book Repair</span>
        </Link>
      </div>
    </div>
  );
}
