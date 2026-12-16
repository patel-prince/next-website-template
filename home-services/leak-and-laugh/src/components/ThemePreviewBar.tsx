"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "@/components/Icons";

const THEME_PRESETS = [
  { id: "crimson", label: "Crimson", color: "#7B0F23" },
  { id: "navy", label: "Navy", color: "#14365D" },
  { id: "forest", label: "Forest", color: "#1F4D3A" },
  { id: "copper", label: "Copper", color: "#8C3B1E" },
  { id: "charcoal", label: "Charcoal", color: "#2D3136" },
] as const;

type ThemeId = (typeof THEME_PRESETS)[number]["id"];

export function ThemePreviewBar() {
  const [activeTheme, setActiveTheme] = useState<ThemeId>("crimson");
  const [mode, setMode] = useState<"light" | "dark">("light");

  useEffect(() => {
    const sync = () => {
      const savedTheme = (localStorage.getItem("leaklaugh-theme") ||
        "crimson") as ThemeId;
      const savedMode =
        (localStorage.getItem("leaklaugh-mode") as "light" | "dark") || "light";
      setActiveTheme(savedTheme);
      setMode(savedMode);
      document.documentElement.setAttribute("data-theme", savedTheme);
      document.documentElement.setAttribute("data-mode", savedMode);
    };
    sync();
    window.addEventListener("leaklaugh-theme-change", sync);
    return () => window.removeEventListener("leaklaugh-theme-change", sync);
  }, []);

  const selectTheme = (id: ThemeId) => {
    setActiveTheme(id);
    document.documentElement.setAttribute("data-theme", id);
    localStorage.setItem("leaklaugh-theme", id);
  };

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.setAttribute("data-mode", next);
    localStorage.setItem("leaklaugh-mode", next);
    window.dispatchEvent(new Event("leaklaugh-theme-change"));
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
                  : "border-black/15 hover:scale-105"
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
