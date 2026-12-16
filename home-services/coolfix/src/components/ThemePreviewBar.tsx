"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon, MoonIcon, SunIcon } from "@/components/Icons";

export type ThemeMode = "dark" | "light";
export type ThemeColorId = "ember" | "ice" | "emerald" | "violet";

interface ColorPreset {
  id: ThemeColorId;
  label: string;
  swatch: string;
  dark: Record<string, string>;
  light: Record<string, string>;
}

const colorPresets: ColorPreset[] = [
  {
    id: "ember",
    label: "Ember",
    swatch: "#d94e1a",
    dark: {
      "--background": "#141414",
      "--surface": "#1c1c1c",
      "--surface-elevated": "#262626",
      "--border": "#2f2f2f",
      "--foreground": "#fff9f7",
      "--muted-foreground": "#9ca3af",
      "--primary": "#d94e1a",
      "--primary-hover": "#c24314",
      "--primary-glow": "#ff7b4b",
      "--primary-foreground": "#fff9f7",
    },
    light: {
      "--background": "#f6f5f4",
      "--surface": "#ffffff",
      "--surface-elevated": "#f0ece9",
      "--border": "#e5ddd8",
      "--foreground": "#181412",
      "--muted-foreground": "#57504b",
      "--primary": "#d94e1a",
      "--primary-hover": "#c24314",
      "--primary-glow": "#ea580c",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "ice",
    label: "Ice Blue",
    swatch: "#0284c7",
    dark: {
      "--background": "#0d131f",
      "--surface": "#131c2e",
      "--surface-elevated": "#1b273d",
      "--border": "#24344d",
      "--foreground": "#f8fafc",
      "--muted-foreground": "#94a3b8",
      "--primary": "#0284c7",
      "--primary-hover": "#0369a1",
      "--primary-glow": "#38bdf8",
      "--primary-foreground": "#f8fafc",
    },
    light: {
      "--background": "#f3f7fb",
      "--surface": "#ffffff",
      "--surface-elevated": "#e8f1fa",
      "--border": "#d7e3f0",
      "--foreground": "#0f172a",
      "--muted-foreground": "#475569",
      "--primary": "#0284c7",
      "--primary-hover": "#0369a1",
      "--primary-glow": "#0284c7",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#059669",
    dark: {
      "--background": "#0f1513",
      "--surface": "#16201c",
      "--surface-elevated": "#1e2c26",
      "--border": "#283932",
      "--foreground": "#f5fbf8",
      "--muted-foreground": "#9ca3af",
      "--primary": "#059669",
      "--primary-hover": "#047857",
      "--primary-glow": "#34d399",
      "--primary-foreground": "#f5fbf8",
    },
    light: {
      "--background": "#f3f9f6",
      "--surface": "#ffffff",
      "--surface-elevated": "#e7f3ed",
      "--border": "#d4e6dd",
      "--foreground": "#0f1f18",
      "--muted-foreground": "#475c52",
      "--primary": "#059669",
      "--primary-hover": "#047857",
      "--primary-glow": "#059669",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "#7c3aed",
    dark: {
      "--background": "#12101a",
      "--surface": "#1a1726",
      "--surface-elevated": "#252036",
      "--border": "#312b47",
      "--foreground": "#faf8ff",
      "--muted-foreground": "#a69ec0",
      "--primary": "#7c3aed",
      "--primary-hover": "#6d28d9",
      "--primary-glow": "#a78bfa",
      "--primary-foreground": "#faf8ff",
    },
    light: {
      "--background": "#f6f4fb",
      "--surface": "#ffffff",
      "--surface-elevated": "#ede9f8",
      "--border": "#ded7f0",
      "--foreground": "#171326",
      "--muted-foreground": "#534b6b",
      "--primary": "#7c3aed",
      "--primary-hover": "#6d28d9",
      "--primary-glow": "#7c3aed",
      "--primary-foreground": "#ffffff",
    },
  },
];

const COLOR_KEY = "coolfix-theme-color";
const MODE_KEY = "coolfix-theme-mode";
const THEME_EVENT = "coolfix-theme-change";

function applyTheme(colorId: ThemeColorId, mode: ThemeMode) {
  const preset = colorPresets.find((p) => p.id === colorId) ?? colorPresets[0];
  const vars = mode === "light" ? preset.light : preset.dark;
  const root = document.documentElement;
  root.style.colorScheme = mode;
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

export function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export function getThemeColorSnapshot(): ThemeColorId {
  try {
    const val = window.localStorage.getItem(COLOR_KEY);
    if (
      val === "ember" ||
      val === "ice" ||
      val === "emerald" ||
      val === "violet"
    ) {
      return val;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "ember";
}

export function getThemeModeSnapshot(): ThemeMode {
  try {
    return window.localStorage.getItem(MODE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function setThemeColor(colorId: ThemeColorId) {
  const mode = getThemeModeSnapshot();
  try {
    window.localStorage.setItem(COLOR_KEY, colorId);
    window.dispatchEvent(new Event(THEME_EVENT));
  } catch {
    // Ignore storage restrictions
  }
  applyTheme(colorId, mode);
}

export function setThemeMode(mode: ThemeMode) {
  const colorId = getThemeColorSnapshot();
  try {
    window.localStorage.setItem(MODE_KEY, mode);
    window.dispatchEvent(new Event(THEME_EVENT));
  } catch {
    // Ignore storage restrictions
  }
  applyTheme(colorId, mode);
}

export function ThemePreviewBar() {
  const [open, setOpen] = useState(false);
  const activeColor = useSyncExternalStore(
    subscribeTheme,
    getThemeColorSnapshot,
    () => "ember" as ThemeColorId
  );
  const activeMode = useSyncExternalStore(
    subscribeTheme,
    getThemeModeSnapshot,
    () => "dark" as ThemeMode
  );

  useEffect(() => {
    applyTheme(activeColor, activeMode);
  }, [activeColor, activeMode]);

  const activePreset =
    colorPresets.find((p) => p.id === activeColor) ?? colorPresets[0];

  return (
    <div className="fixed right-4 bottom-20 z-40 md:right-5 md:bottom-5">
      {open ? (
        <div
          role="region"
          aria-label="Theme preset switcher"
          className="flex flex-wrap items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-2 shadow-xl backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() =>
              setThemeMode(activeMode === "dark" ? "light" : "dark")
            }
            aria-label={
              activeMode === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground transition-colors hover:border-primary/50"
          >
            {activeMode === "dark" ? (
              <MoonIcon className="h-3 w-3 text-primary-glow" />
            ) : (
              <SunIcon className="h-3 w-3 text-primary-glow" />
            )}
            <span className="capitalize">{activeMode}</span>
          </button>

          <div className="flex items-center gap-1.5">
            {colorPresets.map((preset) => {
              const selected = preset.id === activeColor;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setThemeColor(preset.id)}
                  aria-pressed={selected}
                  title={preset.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                    selected
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: preset.swatch }}
                    className="h-2.5 w-2.5 rounded-full border border-foreground/20"
                  />
                  <span className="hidden sm:inline">{preset.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close theme switcher"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme preset switcher"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3.5 py-2 font-mono text-[11px] font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary/50"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: activePreset.swatch }}
            className="h-3 w-3 rounded-full border border-foreground/20"
          />
          <span>Theme</span>
        </button>
      )}
    </div>
  );
}
