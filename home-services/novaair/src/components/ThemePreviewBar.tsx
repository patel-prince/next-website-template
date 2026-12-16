"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon, MoonIcon, SunIcon } from "@/components/Icons";

export type ThemeMode = "light" | "dark";
export type ThemeColorId = "cobalt" | "emerald" | "ember" | "violet";

interface ColorPreset {
  id: ThemeColorId;
  label: string;
  swatch: string;
  light: Record<string, string>;
  dark: Record<string, string>;
}

const colorPresets: ColorPreset[] = [
  {
    id: "cobalt",
    label: "Cobalt",
    swatch: "#0b67c2",
    light: {
      "--background": "#ffffff",
      "--surface": "#f4f7fb",
      "--surface-elevated": "#e8eef6",
      "--border": "#d5e0ec",
      "--foreground": "#0f172a",
      "--muted-foreground": "#475569",
      "--navy": "#083467",
      "--navy-foreground": "#ffffff",
      "--primary": "#0b67c2",
      "--primary-hover": "#0954a0",
      "--primary-foreground": "#ffffff",
    },
    dark: {
      "--background": "#0a111c",
      "--surface": "#101a2a",
      "--surface-elevated": "#162338",
      "--border": "#20314b",
      "--foreground": "#f1f5f9",
      "--muted-foreground": "#94a3b8",
      "--navy": "#06254a",
      "--navy-foreground": "#f8fafc",
      "--primary": "#1a7fe3",
      "--primary-hover": "#0b67c2",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#059669",
    light: {
      "--background": "#ffffff",
      "--surface": "#f2f8f5",
      "--surface-elevated": "#e5f2eb",
      "--border": "#cfe3d8",
      "--foreground": "#0f1f18",
      "--muted-foreground": "#475c52",
      "--navy": "#064e3b",
      "--navy-foreground": "#ffffff",
      "--primary": "#059669",
      "--primary-hover": "#047857",
      "--primary-foreground": "#ffffff",
    },
    dark: {
      "--background": "#0a1310",
      "--surface": "#101e19",
      "--surface-elevated": "#162922",
      "--border": "#203a30",
      "--foreground": "#effaf5",
      "--muted-foreground": "#94aea1",
      "--navy": "#053327",
      "--navy-foreground": "#f0fdf7",
      "--primary": "#10b981",
      "--primary-hover": "#059669",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "ember",
    label: "Ember",
    swatch: "#d94e1a",
    light: {
      "--background": "#ffffff",
      "--surface": "#f8f5f3",
      "--surface-elevated": "#f0e9e5",
      "--border": "#e5dad3",
      "--foreground": "#181412",
      "--muted-foreground": "#57504b",
      "--navy": "#431407",
      "--navy-foreground": "#ffffff",
      "--primary": "#d94e1a",
      "--primary-hover": "#c24314",
      "--primary-foreground": "#ffffff",
    },
    dark: {
      "--background": "#120f0e",
      "--surface": "#1b1614",
      "--surface-elevated": "#251e1b",
      "--border": "#362b26",
      "--foreground": "#faf6f4",
      "--muted-foreground": "#a89c96",
      "--navy": "#2b0d05",
      "--navy-foreground": "#fff7f5",
      "--primary": "#e85d26",
      "--primary-hover": "#d94e1a",
      "--primary-foreground": "#ffffff",
    },
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "#6d28d9",
    light: {
      "--background": "#ffffff",
      "--surface": "#f6f4fb",
      "--surface-elevated": "#ece7f7",
      "--border": "#ddd5ef",
      "--foreground": "#171326",
      "--muted-foreground": "#534b6b",
      "--navy": "#2e1065",
      "--navy-foreground": "#ffffff",
      "--primary": "#6d28d9",
      "--primary-hover": "#5b21b6",
      "--primary-foreground": "#ffffff",
    },
    dark: {
      "--background": "#0f0c18",
      "--surface": "#171224",
      "--surface-elevated": "#211a33",
      "--border": "#2f2647",
      "--foreground": "#f8f6ff",
      "--muted-foreground": "#a298bf",
      "--navy": "#1e0a45",
      "--navy-foreground": "#f5f3ff",
      "--primary": "#8b5cf6",
      "--primary-hover": "#7c3aed",
      "--primary-foreground": "#ffffff",
    },
  },
];

const COLOR_KEY = "novaair-theme-color";
const MODE_KEY = "novaair-theme";
const THEME_EVENT = "novaair-theme-change";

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
      val === "cobalt" ||
      val === "emerald" ||
      val === "ember" ||
      val === "violet"
    ) {
      return val;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "cobalt";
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
    () => "cobalt" as ThemeColorId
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
          className="flex flex-wrap items-center gap-2 rounded-none border border-border bg-background/95 px-3 py-2 shadow-xl backdrop-blur-md"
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
            className="inline-flex items-center gap-1.5 rounded-none border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-bold text-foreground transition-colors hover:border-primary"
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
                  className={`inline-flex items-center gap-1.5 rounded-none border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                    selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: preset.swatch }}
                    className="h-2.5 w-2.5 rounded-none border border-foreground/20"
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
            className="inline-flex h-6 w-6 items-center justify-center rounded-none text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme preset switcher"
          className="inline-flex items-center gap-2 rounded-none border border-border bg-background/95 px-3.5 py-2 font-mono text-[11px] font-bold text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary"
        >
          <span
            aria-hidden="true"
            style={{ backgroundColor: activePreset.swatch }}
            className="h-3 w-3 rounded-none border border-foreground/20"
          />
          <span>THEME</span>
        </button>
      )}
    </div>
  );
}
