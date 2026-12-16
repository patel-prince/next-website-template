"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import {
  CalendarIcon,
  ClockIcon,
  CloseIcon,
  FlowFixLogoMark,
  MenuIcon,
  PhoneIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur-md">
      {/* Top 24/7 emergency dispatch strip */}
      <div className="bg-navy text-navy-foreground">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-[11px] sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <ClockIcon className="h-3.5 w-3.5 text-teal-300" />
            <span>{siteConfig.serviceHours}</span>
          </span>
          <a
            href={telHref}
            className="inline-flex items-center gap-1.5 font-mono font-semibold text-teal-200 transition-colors hover:text-white"
          >
            <PhoneIcon className="h-3 w-3" />
            <span>{siteConfig.phone}</span>
          </a>
        </div>
      </div>

      {/* Main editorial navigation bar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-foreground">
          <FlowFixLogoMark className="h-8 w-8 shrink-0" />
          <div className="leading-none">
            <span className="block text-base font-bold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="block font-mono text-[9px] font-semibold tracking-wider text-primary">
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
              className="text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary-hover md:inline-flex"
          >
            <CalendarIcon className="h-3.5 w-3.5" />
            <span>Book Plumber</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="flowfix-mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary md:hidden"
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

      {/* Animated mobile drawer */}
      <div
        id="flowfix-mobile-nav"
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
                className="rounded-md px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-surface-elevated"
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
