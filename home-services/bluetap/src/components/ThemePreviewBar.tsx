"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon, MoonIcon, SunIcon } from "@/components/Icons";

export type ThemeMode = "dark" | "light";
export type ThemeColorId = "gold" | "bluetap" | "copper" | "emerald";

interface ColorPreset {
  id: ThemeColorId;
  label: string;
  swatch: string;
  dark: Record<string, string>;
  light: Record<string, string>;
}

const colorPresets: ColorPreset[] = [
  {
    id: "gold",
    label: "Gold",
    swatch: "#d4a359",
    dark: {
      "--background": "#0b0a09",
      "--surface": "#141210",
      "--surface-elevated": "#1e1b18",
      "--border": "#2c2722",
      "--foreground": "#f8f5f0",
      "--muted-foreground": "#a89f94",
      "--cream": "#f4f1ea",
      "--cream-foreground": "#141210",
      "--cream-muted": "#5c554c",
      "--primary": "#d4a359",
      "--primary-hover": "#c08e42",
      "--primary-foreground": "#141210",
    },
    light: {
      "--background": "#faf8f4",
      "--surface": "#ffffff",
      "--surface-elevated": "#f2ede4",
      "--border": "#e3dacb",
      "--foreground": "#171411",
      "--muted-foreground": "#5c5449",
      "--cream": "#141210",
      "--cream-foreground": "#f8f5f0",
      "--cream-muted": "#a89f94",
      "--primary": "#b88635",
      "--primary-hover": "#9c6f27",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "bluetap",
    label: "BlueTap",
    swatch: "#2563eb",
    dark: {
      "--background": "#090d16",
      "--surface": "#101726",
      "--surface-elevated": "#172238",
      "--border": "#22314f",
      "--foreground": "#f1f5f9",
      "--muted-foreground": "#94a3b8",
      "--cream": "#eef4fb",
      "--cream-foreground": "#0f172a",
      "--cream-muted": "#475569",
      "--primary": "#3b82f6",
      "--primary-hover": "#2563eb",
      "--primary-foreground": "#ffffff",
    },
    light: {
      "--background": "#f6f9fd",
      "--surface": "#ffffff",
      "--surface-elevated": "#eaf1fb",
      "--border": "#d4e0f0",
      "--foreground": "#0f172a",
      "--muted-foreground": "#475569",
      "--cream": "#0f172a",
      "--cream-foreground": "#f8fafc",
      "--cream-muted": "#94a3b8",
      "--primary": "#2563eb",
      "--primary-hover": "#1d4ed8",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "copper",
    label: "Copper",
    swatch: "#d95d24",
    dark: {
      "--background": "#100c0a",
      "--surface": "#1a1310",
      "--surface-elevated": "#241b17",
      "--border": "#362822",
      "--foreground": "#faf6f3",
      "--muted-foreground": "#ab9d95",
      "--cream": "#f7f1ec",
      "--cream-foreground": "#1a1310",
      "--cream-muted": "#5e5149",
      "--primary": "#e06d35",
      "--primary-hover": "#c85620",
      "--primary-foreground": "#ffffff",
    },
    light: {
      "--background": "#fbf8f6",
      "--surface": "#ffffff",
      "--surface-elevated": "#f4ece7",
      "--border": "#e6d8cf",
      "--foreground": "#1c1613",
      "--muted-foreground": "#5c4f48",
      "--cream": "#1a1310",
      "--cream-foreground": "#faf6f3",
      "--cream-muted": "#ab9d95",
      "--primary": "#c85620",
      "--primary-hover": "#a84516",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#10b981",
    dark: {
      "--background": "#09110e",
      "--surface": "#101c17",
      "--surface-elevated": "#172821",
      "--border": "#223a30",
      "--foreground": "#effaf5",
      "--muted-foreground": "#94aea1",
      "--cream": "#eef7f3",
      "--cream-foreground": "#0f1c16",
      "--cream-muted": "#475e53",
      "--primary": "#10b981",
      "--primary-hover": "#059669",
      "--primary-foreground": "#05261a",
    },
    light: {
      "--background": "#f6fbf9",
      "--surface": "#ffffff",
      "--surface-elevated": "#e8f5ef",
      "--border": "#d2e6dc",
      "--foreground": "#0f1f18",
      "--muted-foreground": "#475c52",
      "--cream": "#0f1c16",
      "--cream-foreground": "#effaf5",
      "--cream-muted": "#94aea1",
      "--primary": "#059669",
      "--primary-hover": "#047857",
      "--primary-foreground": "#ffffff",
    },
  },
];

const COLOR_KEY = "bluetap-theme-color";
const MODE_KEY = "bluetap-theme";
const THEME_EVENT = "bluetap-theme-change";

function applyTheme(colorId: ThemeColorId, mode: ThemeMode) {
  const preset = colorPresets.find((p) => p.id === colorId) ?? colorPresets[0];
  const vars = mode === "dark" ? preset.dark : preset.light;
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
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
      val === "gold" ||
      val === "bluetap" ||
      val === "copper" ||
      val === "emerald"
    ) {
      return val;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "gold";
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
    () => "gold" as ThemeColorId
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
          className="flex flex-wrap items-center gap-2 rounded-md border border-border bg-surface/95 px-3 py-2 shadow-xl backdrop-blur-md"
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
            className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground transition-colors hover:border-primary"
          >
            {activeMode === "dark" ? (
              <MoonIcon className="h-3 w-3 text-primary" />
            ) : (
              <SunIcon className="h-3 w-3 text-primary" />
            )}
            <span className="uppercase">{activeMode}</span>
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
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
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
            className="inline-flex h-6 w-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme preset switcher"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/95 px-3.5 py-2 font-mono text-[11px] font-semibold text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary"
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
