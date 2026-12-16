"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/data/site";
import {
  ArrowRightIcon,
  CloseIcon,
  CoolfixLogoMark,
  GridActionIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";
import {
  getThemeModeSnapshot,
  setThemeMode,
  subscribeTheme,
  type ThemeMode,
} from "./ThemePreviewBar";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeMode = useSyncExternalStore(
    subscribeTheme,
    getThemeModeSnapshot,
    () => "dark" as ThemeMode
  );
  const isLight = activeMode === "light";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-base font-semibold tracking-tight text-foreground"
        >
          <CoolfixLogoMark className="h-7 w-7 transition-transform duration-300 group-hover:rotate-12" />
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setThemeMode(isLight ? "dark" : "light")}
            aria-label={
              isLight ? "Switch to dark mode" : "Switch to light mode"
            }
            title={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-primary/50"
          >
            {isLight ? (
              <MoonIcon className="h-4 w-4 text-primary-glow" />
            ) : (
              <SunIcon className="h-4 w-4 text-primary-glow" />
            )}
          </button>

          <Link
            href={siteConfig.hero.primaryCta.href}
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:scale-95 md:inline-flex"
          >
            <GridActionIcon className="h-3.5 w-3.5" />
            <span>{siteConfig.hero.primaryCta.label}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="coolfix-mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-primary/50 md:hidden"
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
        id="coolfix-mobile-nav"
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
            className="flex flex-col gap-2 px-4 py-4"
          >
            {siteConfig.navItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: mobileOpen ? `${idx * 45}ms` : "0ms",
                }}
                className={`group flex items-center justify-between rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/50 ${
                  mobileOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
              >
                <span>{item.label}</span>
                <ArrowRightIcon className="h-4 w-4 text-primary-glow transition-transform group-hover:translate-x-1" />
              </Link>
            ))}

            <Link
              href={siteConfig.hero.primaryCta.href}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              <GridActionIcon className="h-4 w-4" />
              <span>{siteConfig.hero.primaryCta.label}</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
