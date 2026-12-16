"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon, MoonIcon, SunIcon } from "@/components/Icons";

export type ThemeMode = "light" | "dark";
export type ThemeColorId =
  "olive" | "petrol" | "terracotta" | "slate" | "forest";

interface ColorPreset {
  id: ThemeColorId;
  label: string;
  swatch: string;
  light: Record<string, string>;
  dark: Record<string, string>;
}

const colorPresets: ColorPreset[] = [
  {
    id: "olive",
    label: "Olive",
    swatch: "#425426",
    light: {
      "--background": "#ede4d3",
      "--surface": "#ffffff",
      "--surface-soft": "#f7f2e8",
      "--border": "#d9ceb9",
      "--foreground": "#232b18",
      "--muted-foreground": "#555e49",
      "--olive": "#425426",
      "--olive-hover": "#34431d",
      "--olive-foreground": "#f8f4ec",
      "--sand-accent": "#e6dbc7",
    },
    dark: {
      "--background": "#141710",
      "--surface": "#1d2217",
      "--surface-soft": "#252b1e",
      "--border": "#323a29",
      "--foreground": "#f2efe8",
      "--muted-foreground": "#b4baa8",
      "--olive": "#4f662d",
      "--olive-hover": "#415524",
      "--olive-foreground": "#f8f4ec",
      "--sand-accent": "#2d3424",
    },
  },
  {
    id: "petrol",
    label: "Petrol Rust",
    swatch: "#1c4f61",
    light: {
      "--background": "#f3ece5",
      "--surface": "#ffffff",
      "--surface-soft": "#f8f4ef",
      "--border": "#dfd1c5",
      "--foreground": "#1c2b30",
      "--muted-foreground": "#594e49",
      "--olive": "#1c4f61",
      "--olive-hover": "#153d4b",
      "--olive-foreground": "#f7f3ee",
      "--sand-accent": "#8b4338",
    },
    dark: {
      "--background": "#10171b",
      "--surface": "#162026",
      "--surface-soft": "#1d2a32",
      "--border": "#2a3b45",
      "--foreground": "#f4efe9",
      "--muted-foreground": "#b4aba3",
      "--olive": "#276b82",
      "--olive-hover": "#1c4f61",
      "--olive-foreground": "#f8f4ef",
      "--sand-accent": "#a35043",
    },
  },
  {
    id: "terracotta",
    label: "Terracotta",
    swatch: "#9c4a2d",
    light: {
      "--background": "#f2e7dc",
      "--surface": "#ffffff",
      "--surface-soft": "#faf4ee",
      "--border": "#e0cebe",
      "--foreground": "#2c1b14",
      "--muted-foreground": "#664c41",
      "--olive": "#9c4a2d",
      "--olive-hover": "#823c23",
      "--olive-foreground": "#fbf6f2",
      "--sand-accent": "#ebd8c8",
    },
    dark: {
      "--background": "#19120f",
      "--surface": "#241915",
      "--surface-soft": "#2e201b",
      "--border": "#3f2c25",
      "--foreground": "#f6efe9",
      "--muted-foreground": "#c2aca2",
      "--olive": "#b85836",
      "--olive-hover": "#9c4a2d",
      "--olive-foreground": "#fbf6f2",
      "--sand-accent": "#36251f",
    },
  },
  {
    id: "slate",
    label: "Slate",
    swatch: "#2c4a66",
    light: {
      "--background": "#e7ecf0",
      "--surface": "#ffffff",
      "--surface-soft": "#f4f7f9",
      "--border": "#cfd9e1",
      "--foreground": "#162430",
      "--muted-foreground": "#4a5d6e",
      "--olive": "#2c4a66",
      "--olive-hover": "#21394f",
      "--olive-foreground": "#f5f8fa",
      "--sand-accent": "#d9e3eb",
    },
    dark: {
      "--background": "#10151b",
      "--surface": "#171f27",
      "--surface-soft": "#1e2933",
      "--border": "#2a3846",
      "--foreground": "#eef3f7",
      "--muted-foreground": "#9db0c0",
      "--olive": "#396185",
      "--olive-hover": "#2c4a66",
      "--olive-foreground": "#f5f8fa",
      "--sand-accent": "#23303d",
    },
  },
  {
    id: "forest",
    label: "Forest",
    swatch: "#1e5642",
    light: {
      "--background": "#e4ece6",
      "--surface": "#ffffff",
      "--surface-soft": "#f3f7f4",
      "--border": "#cad8ce",
      "--foreground": "#14261f",
      "--muted-foreground": "#486055",
      "--olive": "#1e5642",
      "--olive-hover": "#164333",
      "--olive-foreground": "#f3f8f5",
      "--sand-accent": "#d5e3d9",
    },
    dark: {
      "--background": "#0f1714",
      "--surface": "#16211c",
      "--surface-soft": "#1d2c25",
      "--border": "#293d34",
      "--foreground": "#edf5f1",
      "--muted-foreground": "#9cb4a8",
      "--olive": "#276e54",
      "--olive-hover": "#1e5642",
      "--olive-foreground": "#f3f8f5",
      "--sand-accent": "#22342c",
    },
  },
];

const COLOR_KEY = "plumbly-theme-color";
const MODE_KEY = "plumbly-theme";
const THEME_EVENT = "plumbly-theme-change";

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
      val === "olive" ||
      val === "petrol" ||
      val === "terracotta" ||
      val === "slate" ||
      val === "forest"
    ) {
      return val;
    }
  } catch {
    // Ignore storage restrictions
  }
  return "olive";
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
    () => "olive" as ThemeColorId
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
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground transition-colors hover:border-olive"
          >
            {activeMode === "dark" ? (
              <MoonIcon className="h-3 w-3 text-olive" />
            ) : (
              <SunIcon className="h-3 w-3 text-olive" />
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
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                    selected
                      ? "border-olive bg-olive text-olive-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: preset.swatch }}
                    className="h-2.5 w-2.5 rounded-full border border-white/40"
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
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3.5 py-2 font-mono text-[11px] font-semibold text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-olive"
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
