"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CloseIcon,
  LeakLaughLogoMark,
  MenuIcon,
  PhoneIcon,
  SocialIcon,
} from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NAV_ITEMS, SITE } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["services", "about", "remodeling", "specialty"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveHash(`/#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    const onHashChange = () => {
      if (window.location.hash) {
        setActiveHash(`/${window.location.hash}`);
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener("hashchange", onHashChange);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname]);

  const activeNavLabel =
    pathname === "/contact"
      ? "CONTACT"
      : pathname === "/"
        ? (NAV_ITEMS.find((item) => item.href === activeHash)?.label ?? "")
        : "";

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--card-bg)] shadow-xs">
      {/* Top Crimson Utility Bar */}
      <div className="bg-[var(--brand-primary)] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 py-1.5 text-[11px] font-semibold tracking-wider uppercase sm:px-6">
          <span className="hidden opacity-90 sm:inline">
            {SITE.serviceAreaBanner}
          </span>
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-1.5 font-bold tracking-wide hover:opacity-85"
          >
            <PhoneIcon className="h-3 w-3" />
            <span>{SITE.phoneDisplay}</span>
          </a>
          <Link
            href="/contact"
            aria-label="Connect with Leak & Laugh"
            className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
          >
            <SocialIcon className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <LeakLaughLogoMark className="h-10 w-13 shrink-0" />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-[var(--brand-primary)] sm:text-xl">
              {SITE.brandName}
            </span>
            <span className="block text-[9px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              {SITE.brandTagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavLabel === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`border-b-2 py-1 text-[11px] font-bold tracking-wider uppercase transition ${
                  isActive
                    ? "border-[var(--brand-ink)] text-[var(--brand-ink)]"
                    : "border-transparent text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--card-bg)] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-bold tracking-wider text-[var(--text-primary)] uppercase hover:text-[var(--brand-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
