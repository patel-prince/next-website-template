"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

export function ThemeToggle() {
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-mode");
    if (current === "dark") {
      const id = requestAnimationFrame(() => setMode("dark"));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.setAttribute("data-mode", next);
    localStorage.setItem("earthontop-mode", next);
    window.dispatchEvent(new Event("earthontop-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--card-bg)] text-[var(--text-primary)] transition hover:border-[var(--brand-accent)]"
    >
      {mode === "dark" ? (
        <SunIcon className="h-4 w-4" />
      ) : (
        <MoonIcon className="h-4 w-4" />
      )}
    </button>
  );
}
