"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { BlueTapLogoMark, CloseIcon, MenuIcon, PhoneIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = `tel:${siteConfig.phone.replace(/\s+/g, "")}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-foreground">
          <BlueTapLogoMark className="h-8 w-8 shrink-0" />
          <div className="leading-none">
            <span className="block text-sm font-bold tracking-wider text-foreground">
              {siteConfig.name}
            </span>
            <span className="block font-mono text-[9px] font-semibold tracking-[0.25em] text-primary">
              {siteConfig.subtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-sm border border-primary/60 bg-surface px-3.5 py-2 font-mono text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            <PhoneIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="bluetap-mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:border-primary lg:hidden"
          >
            <MenuIcon
              className={`h-5 w-5 transition-all duration-300 ${
                mobileOpen
                  ? "scale-75 rotate-90 opacity-0"
                  : "scale-100 rotate-0 opacity-100"
              }`}
            />
            <CloseIcon
              className={`absolute h-5 w-5 transition-all duration-300 ${
                mobileOpen
                  ? "scale-100 rotate-0 opacity-100"
                  : "scale-75 -rotate-90 opacity-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="bluetap-mobile-nav"
        aria-hidden={!mobileOpen}
        className={`grid overflow-hidden transition-all duration-300 ease-out lg:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] border-t border-border opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden bg-surface">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2 font-mono text-xs font-semibold tracking-wider text-foreground transition-colors hover:bg-surface-elevated hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
