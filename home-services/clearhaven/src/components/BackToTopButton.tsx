"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/Icons";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed right-4 bottom-20 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--brand-accent)] text-[var(--brand-accent-text)] shadow-lg transition hover:bg-[var(--brand-accent-hover)] md:right-5 md:bottom-5"
    >
      <ArrowUpIcon className="h-4 w-4" />
    </button>
  );
}
