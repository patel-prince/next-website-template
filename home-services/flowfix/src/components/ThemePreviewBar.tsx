"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon, MoonIcon, SunIcon } from "@/components/Icons";

export type ThemeMode = "light" | "dark";
export type ThemeColorId = "teal" | "copper" | "cobalt" | "emerald";

interface ColorPreset {
  id: ThemeColorId;
  label: string;
  swatch: string;
  light: Record<string, string>;
  dark: Record<string, string>;
}

const colorPresets: ColorPreset[] = [
  {
    id: "teal",
    label: "Ocean Teal",
    swatch: "#0f766e",
    light: {
      "--background": "#f8fafb",
      "--surface": "#ffffff",
      "--surface-elevated": "#eef4f5",
      "--border": "#d7e3e5",
      "--foreground": "#0f172a",
      "--muted-foreground": "#475569",
      "--navy": "#0c2633",
      "--navy-foreground": "#f8fafc",
      "--primary": "#0f766e",
      "--primary-hover": "#0d5e58",
      "--primary-foreground": "#ffffff",
      "--accent": "#c2591b",
    },
    dark: {
      "--background": "#091116",
      "--surface": "#0f1b22",
      "--surface-elevated": "#162630",
      "--border": "#1e3340",
      "--foreground": "#f1f5f9",
      "--muted-foreground": "#94a3b8",
      "--navy": "#06141b",
      "--navy-foreground": "#f8fafc",
      "--primary": "#14b8a6",
      "--primary-hover": "#0d9488",
      "--primary-foreground": "#06211e",
      "--accent": "#f97316",
    },
  },
  {
    id: "copper",
    label: "Copper",
    swatch: "#c2591b",
    light: {
      "--background": "#faf8f6",
      "--surface": "#ffffff",
      "--surface-elevated": "#f3ede8",
      "--border": "#e6dbd2",
      "--foreground": "#1c1917",
      "--muted-foreground": "#57534e",
      "--navy": "#291d16",
      "--navy-foreground": "#fafaf9",
      "--primary": "#c2591b",
      "--primary-hover": "#9a4514",
      "--primary-foreground": "#ffffff",
      "--accent": "#0f766e",
    },
    dark: {
      "--background": "#120e0c",
      "--surface": "#1c1613",
      "--surface-elevated": "#261e1a",
      "--border": "#362b24",
      "--foreground": "#faf7f5",
      "--muted-foreground": "#a8a29e",
      "--navy": "#1a110d",
      "--navy-foreground": "#fafaf9",
      "--primary": "#ea6d28",
      "--primary-hover": "#c2591b",
      "--primary-foreground": "#ffffff",
      "--accent": "#14b8a6",
    },
  },
  {
    id: "cobalt",
    label: "Cobalt",
    swatch: "#0b67c2",
    light: {
      "--background": "#f6f9fc",
      "--surface": "#ffffff",
      "--surface-elevated": "#eaf1f8",
      "--border": "#d4e0ec",
      "--foreground": "#0f172a",
      "--muted-foreground": "#475569",
      "--navy": "#082b52",
      "--navy-foreground": "#f8fafc",
      "--primary": "#0b67c2",
      "--primary-hover": "#0954a0",
      "--primary-foreground": "#ffffff",
      "--accent": "#c2591b",
    },
    dark: {
      "--background": "#09101a",
      "--surface": "#101a29",
      "--surface-elevated": "#17253a",
      "--border": "#21334d",
      "--foreground": "#f1f5f9",
      "--muted-foreground": "#94a3b8",
      "--navy": "#061b33",
      "--navy-foreground": "#f8fafc",
      "--primary": "#3b82f6",
      "--primary-hover": "#2563eb",
      "--primary-foreground": "#ffffff",
      "--accent": "#f97316",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#059669",
    light: {
      "--background": "#f6faf8",
      "--surface": "#ffffff",
      "--surface-elevated": "#e8f3ee",
      "--border": "#d2e5dc",
      "--foreground": "#0f1f18",
      "--muted-foreground": "#475c52",
      "--navy": "#063b2c",
      "--navy-foreground": "#f0fdf7",
      "--primary": "#059669",
      "--primary-hover": "#047857",
      "--primary-foreground": "#ffffff",
      "--accent": "#d97706",
    },
    dark: {
      "--background": "#09130f",
      "--surface": "#101f19",
      "--surface-elevated": "#172b23",
      "--border": "#213c31",
      "--foreground": "#effaf5",
      "--muted-foreground": "#94aea1",
      "--navy": "#05261c",
      "--navy-foreground": "#f0fdf7",
      "--primary": "#10b981",
      "--primary-hover": "#059669",
      "--primary-foreground": "#052e20",
      "--accent": "#f59e0b",
    },
  },
];

const COLOR_KEY = "flowfix-theme-color";
const MODE_KEY = "flowfix-theme";
const THEME_EVENT = "flowfix-theme-change";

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
      val === "teal" ||
      val === "copper" ||
      val === "cobalt" ||
      val === "emerald"
    ) {
      return val;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "teal";
}

export function getThemeModeSnapshot(): ThemeMode {
  try {
    const val = window.localStorage.getItem(MODE_KEY);
    if (val === "dark" || val === "light") return val;
  } catch {
    // Ignore storage restrictions
  }
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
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
    () => "teal" as ThemeColorId
  );
  const activeMode = useSyncExternalStore(
    subscribeTheme,
    getThemeModeSnapshot,
    () => "light" as ThemeMode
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
          className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface/95 px-3 py-2 shadow-xl backdrop-blur-md"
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
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground transition-colors hover:border-primary"
          >
            {activeMode === "dark" ? (
              <MoonIcon className="h-3 w-3 text-primary" />
            ) : (
              <SunIcon className="h-3 w-3 text-primary" />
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
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                    selected
                      ? "border-primary bg-primary/10 text-foreground"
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
            className="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme preset switcher"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/95 px-3.5 py-2 font-mono text-[11px] font-semibold text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary"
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
