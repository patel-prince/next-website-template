"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ClearhavenLogoMark,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
} from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NAV_ITEMS, SITE } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("/");

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["about", "services", "gallery"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveHash(`/#${visible.target.id}`);
        } else if (window.scrollY < 260) {
          setActiveHash("/");
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const activeNavLabel =
    pathname === "/contact"
      ? "Contact"
      : pathname === "/"
        ? (NAV_ITEMS.find((item) => item.href === activeHash)?.label ?? "Home")
        : "";

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <ClearhavenLogoMark className="h-8 w-10 shrink-0" />
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] uppercase">
              {SITE.brandName}
            </span>
            <span className="block text-[9px] font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              {SITE.brandTagline}
            </span>
          </div>
        </Link>

        {/* Center Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavLabel === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`border-b-2 py-1 text-xs font-semibold transition ${
                  isActive
                    ? "border-[var(--brand-accent)] text-[var(--brand-ink)]"
                    : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--brand-ink)]"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-[var(--brand-ink)]" />
            <span>Call Now</span>
          </a>
          <Link
            href="/#estimate-card"
            className="rounded-sm bg-[var(--brand-accent)] px-4 py-2 text-xs font-bold text-[var(--brand-accent-text)] shadow-sm transition hover:bg-[var(--brand-accent-hover)]"
          >
            Get Estimate
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] text-[var(--text-primary)]"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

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
                className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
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
