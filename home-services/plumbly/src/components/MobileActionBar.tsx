import Link from "next/link";
import { PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function MobileActionBar() {
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div
      role="region"
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={telHref}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-border bg-surface px-4 text-xs font-bold tracking-wider text-foreground transition-colors hover:border-olive"
        >
          <PhoneIcon className="h-3.5 w-3.5 text-olive" />
          <span>CALL US</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-full bg-olive px-4 text-xs font-bold tracking-wider text-olive-foreground transition-colors hover:bg-olive-hover"
        >
          FREE QUOTE
        </Link>
      </div>
    </div>
  );
}
