import { PhoneIcon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function MobileActionBar() {
  const telHref = `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  return (
    <div
      role="region"
      aria-label="Emergency plumbing call bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-4 py-2.5 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-semibold text-primary uppercase">
            Emergency Plumbing 24/7
          </p>
          <p className="text-sm font-bold text-foreground">
            Call {siteConfig.phone}
          </p>
        </div>
        <a
          href={telHref}
          aria-label={`Call ${siteConfig.phone}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          <PhoneIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
