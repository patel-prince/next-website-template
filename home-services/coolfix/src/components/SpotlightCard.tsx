"use client";

import { useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}

/**
 * Interactive card surface with an ember top-edge highlight and cursor-tracking radial spotlight.
 */
export function SpotlightCard({
  children,
  className = "",
  highlighted = false,
}: SpotlightCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }}
      onMouseLeave={() => setCoords(null)}
      className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ${
        highlighted
          ? "border-primary/60 bg-background shadow-[0_12px_40px_color-mix(in_srgb,var(--primary)_16%,transparent)]"
          : "border-border bg-background/80 hover:border-primary/45"
      } ${className}`}
    >
      {/* Top-edge ember sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary-glow/70 to-transparent transition-opacity duration-300 ${
          highlighted ? "opacity-90" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, color-mix(in srgb, var(--primary-glow) 15%, transparent), transparent 65%)`
            : undefined,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      <div className="relative flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
