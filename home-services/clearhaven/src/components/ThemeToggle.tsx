"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

export function ThemeToggle() {
  const [mode, setMode] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-mode");
    if (current === "light") {
      const id = requestAnimationFrame(() => setMode("light"));
      return () => cancelAnimationFrame(id);
    }
  }, []);

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.setAttribute("data-mode", next);
    localStorage.setItem("clearhaven-mode", next);
    window.dispatchEvent(new Event("clearhaven-theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
      className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--border-subtle)] text-[var(--text-primary)] transition hover:bg-[var(--bg-elevated)]"
    >
      {mode === "dark" ? (
        <SunIcon className="h-4 w-4" />
      ) : (
        <MoonIcon className="h-4 w-4" />
      )}
    </button>
  );
}
