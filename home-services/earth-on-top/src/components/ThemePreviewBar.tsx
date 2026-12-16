"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

const THEME_PRESETS = [
  { id: "terracotta-coral", label: "Terracotta Coral", color: "#DA674A" },
  { id: "teal-patina", label: "Teal Patina", color: "#39998E" },
  { id: "petrol-slate", label: "Petrol Slate", color: "#2B4D59" },
  { id: "warm-apricot", label: "Warm Apricot", color: "#FFAA67" },
  { id: "sunlit-gold", label: "Sunlit Gold", color: "#FFDC7C" },
] as const;

type ThemeId = (typeof THEME_PRESETS)[number]["id"];

export function ThemePreviewBar() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>("terracotta-coral");
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sync = () => {
      const savedTheme = (localStorage.getItem("earthontop-theme") ||
        "terracotta-coral") as ThemeId;
      const savedMode =
        (localStorage.getItem("earthontop-mode") as "light" | "dark") ||
        "light";
      setActiveTheme(savedTheme);
      setMode(savedMode);
      document.documentElement.setAttribute("data-theme", savedTheme);
      document.documentElement.setAttribute("data-mode", savedMode);
    };
    sync();
    window.addEventListener("earthontop-theme-change", sync);
    return () => window.removeEventListener("earthontop-theme-change", sync);
  }, []);

  const selectTheme = (id: ThemeId) => {
    setActiveTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    localStorage.setItem("earthontop-theme", id);
  };

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.setAttribute("data-mode", next);
    localStorage.setItem("earthontop-mode", next);
    window.dispatchEvent(new Event("earthontop-theme-change"));
  };

  return (
    <div className="fixed bottom-20 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--card-bg)]/95 px-3.5 py-2 shadow-lg backdrop-blur-md md:bottom-4">
      <span className="hidden text-[11px] font-bold tracking-wider text-[var(--text-muted)] uppercase sm:inline">
        Theme
      </span>
      <div className="flex items-center gap-1.5">
        {THEME_PRESETS.map((preset) => {
          const isActive = activeTheme === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectTheme(preset.id)}
              title={preset.label}
              aria-label={`Select ${preset.label} theme`}
              className={`h-5 w-5 rounded-full border transition-transform ${
                isActive
                  ? "scale-110 border-[var(--text-primary)] ring-2 ring-[var(--brand-accent)]"
                  : "border-black/20 hover:scale-105"
              }`}
              style={{ backgroundColor: preset.color }}
            />
          );
        })}
      </div>
      <div className="h-4 w-px bg-[var(--border-subtle)]" />
      <button
        type="button"
        onClick={toggleMode}
        aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}
        className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface)]"
      >
        {mode === "dark" ? (
          <>
            <SunIcon className="h-3.5 w-3.5" />
            <span>Light</span>
          </>
        ) : (
          <>
            <MoonIcon className="h-3.5 w-3.5" />
            <span>Dark</span>
          </>
        )}
      </button>
    </div>
  );
}
