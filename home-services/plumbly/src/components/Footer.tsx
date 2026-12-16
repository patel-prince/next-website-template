import Link from "next/link";
import { siteConfig } from "@/data/site";
import { PlumblyLogoMark } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <PlumblyLogoMark className="h-9 w-9" />
            <div className="leading-none">
              <span className="font-display block text-lg font-extrabold tracking-wide text-foreground">
                {siteConfig.name}
              </span>
              <span className="block font-mono text-[9px] font-semibold tracking-[0.2em] text-muted-foreground">
                {siteConfig.subtitle}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold tracking-wider text-foreground/85"
          >
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-olive"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-border pt-6 text-[11px] text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.name} Home Plumbing · {siteConfig.phone}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
