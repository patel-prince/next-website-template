"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRightIcon,
  BrightSkyLogoMark,
  CloseIcon,
  MenuIcon,
} from "@/components/Icons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NAV_ITEMS, SITE } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["projects", "services", "about", "reviews"];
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

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const activeNavLabel =
    pathname === "/"
      ? (NAV_ITEMS.find((item) => item.href === activeHash)?.label ?? "")
      : "";

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <BrightSkyLogoMark className="h-8 w-12 shrink-0" />
          <div className="leading-none">
            <span className="block font-display text-lg font-bold tracking-wide text-[var(--text-primary)] uppercase">
              {SITE.brandName}
            </span>
            <span className="mt-0.5 block text-[9px] font-bold tracking-[0.22em] text-[var(--text-muted)] uppercase">
              {SITE.brandTagline}
            </span>
          </div>
        </Link>

        {/* Center Editorial Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNavLabel === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`border-b-2 py-1 text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                  isActive
                    ? "border-[var(--brand-ink)] text-[var(--brand-ink)]"
                    : "border-transparent text-[var(--text-primary)] hover:text-[var(--brand-ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[var(--brand-accent)] px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-white uppercase transition hover:bg-[var(--brand-accent-hover)]"
          >
            <span>GET A QUOTE</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--text-primary)]"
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
          className="border-t border-[var(--border-subtle)] bg-[var(--card-bg)] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-bold tracking-[0.16em] text-[var(--text-primary)] uppercase hover:text-[var(--brand-ink)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-2 bg-[var(--brand-accent)] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase"
            >
              <span>GET A QUOTE</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
