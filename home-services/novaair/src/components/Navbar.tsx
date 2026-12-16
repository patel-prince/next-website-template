"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import {
  ClockIcon,
  CloseIcon,
  MapPinIcon,
  MenuIcon,
  NovaAirLogoMark,
  PhoneIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct =
        maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      setScrollProgress(pct);
    };
    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      {/* Top navy utility bar */}
      <div className="bg-navy text-navy-foreground">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ClockIcon className="h-3.5 w-3.5 text-sky-300" />
              <span>{siteConfig.serviceHours}</span>
            </span>
            <span className="hidden items-center gap-1.5 text-white/80 sm:inline-flex">
              <MapPinIcon className="h-3.5 w-3.5 text-sky-300" />
              <span>{siteConfig.cityBadge}</span>
            </span>
          </div>

          <a
            href={telHref}
            className="font-mono text-[11px] font-semibold tracking-wide text-sky-200 transition-colors hover:text-white"
          >
            Dispatch: {siteConfig.phone}
          </a>
        </div>
      </div>

      {/* Main sharp-edge navigation bar */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-foreground"
        >
          <NovaAirLogoMark className="h-9 w-9 shrink-0" />
          <div className="leading-none">
            <span className="block text-base font-extrabold tracking-tight text-foreground">
              {siteConfig.name}
            </span>
            <span className="block font-mono text-[9px] font-semibold tracking-[0.22em] text-primary">
              {siteConfig.subtitle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-semibold tracking-wide text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <a
            href={telHref}
            className="hidden items-center gap-2.5 rounded-none bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary-hover md:inline-flex"
          >
            <PhoneIcon className="h-4 w-4 shrink-0" />
            <div className="leading-tight">
              <span className="block text-[10px] font-medium text-white/85">
                Call Us Anytime
              </span>
              <span className="block font-mono text-xs font-bold">
                {siteConfig.phone}
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="novaair-mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-none border border-border bg-surface text-foreground transition-colors hover:border-primary lg:hidden"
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
        id="novaair-mobile-nav"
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
                className="rounded-none border border-transparent px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-border hover:bg-background"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={telHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-none bg-primary px-4 text-xs font-bold text-primary-foreground"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {siteConfig.phone}</span>
            </a>
          </nav>
        </div>
      </div>

      {/* Razor-thin scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-primary transition-[width] duration-75 ease-out"
        />
      </div>
    </header>
  );
}
