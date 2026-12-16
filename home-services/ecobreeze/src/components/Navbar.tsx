"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import {
  ArrowRightIcon,
  CloseIcon,
  EcoBadgeIcon,
  LeafLogoIcon,
  MenuIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 pt-3.5 pb-3 sm:px-6 lg:px-8">
        {/* Top bar: badge left, logo center, CTA right */}
        <div className="flex items-center justify-between gap-4">
          <div className="hidden items-center gap-1.5 text-xs font-medium text-muted-foreground sm:flex">
            <EcoBadgeIcon className="h-4 w-4 text-primary" />
            <span>{siteConfig.topBadge}</span>
          </div>

          <Link
            href="/"
            className="group flex items-center gap-2 text-lg font-bold tracking-tight text-foreground sm:mx-auto"
          >
            <LeafLogoIcon className="h-7 w-7 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105" />
            <span>{siteConfig.name}</span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={siteConfig.headerCta.href}
              className="hidden rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-sm active:translate-y-0 active:scale-95 sm:inline-flex"
            >
              {siteConfig.headerCta.label}
            </Link>

            {/* Animated hamburger-to-close mobile toggle button using icon library */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-2xs transition-all duration-200 hover:border-primary/40 hover:bg-mint-soft active:scale-90 sm:hidden"
            >
              <MenuIcon
                className={`h-5 w-5 transition-all duration-300 ease-out ${
                  mobileOpen
                    ? "scale-75 rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100"
                }`}
              />
              <CloseIcon
                className={`absolute h-5 w-5 transition-all duration-300 ease-out ${
                  mobileOpen
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-75 -rotate-90 opacity-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Centered secondary nav row (desktop) */}
        <nav
          aria-label="Primary navigation"
          className="mt-2.5 hidden items-center justify-center gap-6 border-t border-border/60 pt-2 sm:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold tracking-wide text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Smoothly animated mobile navigation drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`grid overflow-hidden transition-all duration-300 ease-out sm:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] border-t border-border opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden bg-background/98">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-2 px-4 py-4"
          >
            {siteConfig.navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: mobileOpen ? `${index * 55}ms` : "0ms",
                }}
                className={`group flex items-center justify-between rounded-xl border border-border/70 bg-mint-soft/45 px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 ease-out hover:border-primary/40 hover:bg-mint-soft active:scale-[0.98] ${
                  mobileOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRightIcon className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}

            <Link
              href={siteConfig.headerCta.href}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              style={{
                transitionDelay: mobileOpen
                  ? `${siteConfig.navItems.length * 55}ms`
                  : "0ms",
              }}
              className={`mt-1.5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-all duration-300 ease-out hover:bg-primary-hover active:scale-95 ${
                mobileOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
            >
              <span>{siteConfig.headerCta.label}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
