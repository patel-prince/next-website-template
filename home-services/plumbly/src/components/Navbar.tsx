"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { CloseIcon, MenuIcon, PlumblyLogoMark } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-foreground">
          <PlumblyLogoMark className="h-9 w-9 shrink-0" />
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
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-bold tracking-wider text-foreground/85 transition-colors hover:text-olive"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden items-center justify-center rounded-full bg-olive px-5 py-2.5 text-xs font-bold tracking-wider text-olive-foreground transition-colors hover:bg-olive-hover md:inline-flex"
          >
            GET A FREE QUOTE
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="plumbly-mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-olive md:hidden"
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
        id="plumbly-mobile-nav"
        aria-hidden={!mobileOpen}
        className={`grid overflow-hidden transition-all duration-300 ease-out md:hidden ${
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
                className="rounded-lg px-3 py-2 text-xs font-bold tracking-wider text-foreground transition-colors hover:bg-surface-soft"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-olive px-5 text-xs font-bold tracking-wider text-olive-foreground"
            >
              GET A FREE QUOTE
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
