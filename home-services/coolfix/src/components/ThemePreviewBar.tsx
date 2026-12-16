"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon } from "@/components/Icons";

interface ThemePreset {
  id: string;
  label: string;
  swatch: string;
  scheme: "dark" | "light";
  vars: Record<string, string>;
}

const themePresets: ThemePreset[] = [
  {
    id: "ember",
    label: "Ember",
    swatch: "#d94e1a",
    scheme: "dark",
    vars: {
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
  },
  {
    id: "ice",
    label: "Ice Blue",
    swatch: "#0284c7",
    scheme: "dark",
    vars: {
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
  },
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#059669",
    scheme: "dark",
    vars: {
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
  },
  {
    id: "arctic",
    label: "Arctic Light",
    swatch: "#f1f5f9",
    scheme: "light",
    vars: {
      "--background": "#f5f6f8",
      "--surface": "#ffffff",
      "--surface-elevated": "#eef1f4",
      "--border": "#e2e8f0",
      "--foreground": "#111827",
      "--muted-foreground": "#4b5563",
      "--primary": "#d94e1a",
      "--primary-hover": "#c24314",
      "--primary-glow": "#ea580c",
      "--primary-foreground": "#ffffff",
    },
  },
];

const STORAGE_KEY = "coolfix-theme-preset";
const THEME_EVENT = "coolfix-theme-change";

function applyPreset(preset: ThemePreset) {
  const root = document.documentElement;
  root.style.colorScheme = preset.scheme;
  for (const [key, value] of Object.entries(preset.vars)) {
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

export function getThemeSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "ember";
  } catch {
    return "ember";
  }
}

export function selectThemeById(presetId: string) {
  const preset = themePresets.find((p) => p.id === presetId) ?? themePresets[0];
  try {
    window.localStorage.setItem(STORAGE_KEY, preset.id);
    window.dispatchEvent(new Event(THEME_EVENT));
  } catch {
    // Ignore storage restrictions
  }
  applyPreset(preset);
}

export function ThemePreviewBar() {
  const [open, setOpen] = useState(false);
  const activeId = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    () => "ember"
  );

  const activePreset =
    themePresets.find((p) => p.id === activeId) ?? themePresets[0];

  useEffect(() => {
    applyPreset(activePreset);
  }, [activePreset]);

  const handleSelect = (preset: ThemePreset) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preset.id);
      window.dispatchEvent(new Event(THEME_EVENT));
    } catch {
      // Ignore storage restrictions
    }
    applyPreset(preset);
  };

  return (
    <div className="fixed right-4 bottom-20 z-40 md:right-5 md:bottom-5">
      {open ? (
        <div
          role="region"
          aria-label="Theme preset switcher"
          className="flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-2 shadow-xl backdrop-blur-md"
        >
          <span className="font-mono text-[10px] font-semibold text-muted-foreground uppercase">
            Theme
          </span>
          <div className="flex items-center gap-1.5">
            {themePresets.map((preset) => {
              const selected = preset.id === activeId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelect(preset)}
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
            className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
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
