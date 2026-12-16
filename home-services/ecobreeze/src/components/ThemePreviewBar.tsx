"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CloseIcon } from "@/components/Icons";

interface AccentPreset {
  id: string;
  label: string;
  swatch: string;
  vars?: Record<string, string>;
}

const accentPresets: AccentPreset[] = [
  {
    id: "eco",
    label: "Eco Green",
    swatch: "#268a4d",
  },
  {
    id: "teal",
    label: "Ocean Teal",
    swatch: "#0d9488",
    vars: {
      "--primary": "#0d9488",
      "--primary-hover": "#0f766e",
      "--teal-card": "#115e59",
    },
  },
  {
    id: "sky",
    label: "Sky Blue",
    swatch: "#0284c7",
    vars: {
      "--primary": "#0284c7",
      "--primary-hover": "#0369a1",
      "--teal-card": "#075985",
    },
  },
  {
    id: "ember",
    label: "Ember",
    swatch: "#d94e1a",
    vars: {
      "--primary": "#d94e1a",
      "--primary-hover": "#c24314",
      "--teal-card": "#9a3412",
    },
  },
];

const STORAGE_KEY = "ecobreeze-accent-preset";
const ACCENT_EVENT = "ecobreeze-accent-change";
const MANAGED_VARS = ["--primary", "--primary-hover", "--teal-card"];

function applyAccent(preset: AccentPreset) {
  const root = document.documentElement;
  for (const key of MANAGED_VARS) {
    root.style.removeProperty(key);
  }
  if (preset.vars) {
    for (const [key, value] of Object.entries(preset.vars)) {
      root.style.setProperty(key, value);
    }
  }
}

function subscribeAccent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(ACCENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(ACCENT_EVENT, callback);
  };
}

function getAccentSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "eco";
  } catch {
    return "eco";
  }
}

export function ThemePreviewBar() {
  const [open, setOpen] = useState(false);
  const activeId = useSyncExternalStore(
    subscribeAccent,
    getAccentSnapshot,
    () => "eco"
  );

  const activePreset =
    accentPresets.find((p) => p.id === activeId) ?? accentPresets[0];

  useEffect(() => {
    applyAccent(activePreset);
  }, [activePreset]);

  const handleSelect = (preset: AccentPreset) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, preset.id);
      window.dispatchEvent(new Event(ACCENT_EVENT));
    } catch {
      // Ignore storage restrictions
    }
    applyAccent(preset);
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 md:right-5 md:bottom-5">
      {open ? (
        <div
          role="region"
          aria-label="Accent theme switcher"
          className="flex items-center gap-2 rounded-full border border-border bg-card/95 px-3 py-2 shadow-xl backdrop-blur-md"
        >
          <span className="font-mono text-[10px] font-semibold text-muted-foreground uppercase">
            Theme
          </span>
          <div className="flex items-center gap-1.5">
            {accentPresets.map((preset) => {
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
                      ? "border-primary bg-mint-soft text-foreground"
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
            className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open theme preset switcher"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 py-2 font-mono text-[11px] font-medium text-foreground shadow-lg backdrop-blur-md transition-colors hover:border-primary/50"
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
