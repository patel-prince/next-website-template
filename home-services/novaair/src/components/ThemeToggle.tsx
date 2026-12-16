"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./Icons";
import {
  getThemeModeSnapshot,
  setThemeMode,
  subscribeTheme,
  type ThemeMode,
} from "./ThemePreviewBar";

export function ThemeToggle() {
  const activeMode = useSyncExternalStore(
    subscribeTheme,
    getThemeModeSnapshot,
    () => "light" as ThemeMode
  );
  const isDark = activeMode === "dark";

  return (
    <button
      type="button"
      onClick={() => setThemeMode(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-none border border-border bg-surface text-foreground transition-colors hover:border-primary"
    >
      {isDark ? (
        <SunIcon className="h-4 w-4 text-amber-400" />
      ) : (
        <MoonIcon className="h-4 w-4 text-primary" />
      )}
    </button>
  );
}
