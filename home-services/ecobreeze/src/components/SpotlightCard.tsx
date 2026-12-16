"use client";

import { useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}

/**
 * Interactive card surface with a top-edge accent sheen and cursor-tracking radial spotlight.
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
          ? "border-primary bg-mint-soft/60 shadow-sm ring-1 ring-primary"
          : "border-border bg-card hover:border-primary/50"
      } ${className}`}
    >
      {/* Top-edge accent sheen */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent transition-opacity duration-300 ${
          highlighted ? "opacity-90" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: coords ? 1 : 0,
          background: coords
            ? `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, color-mix(in srgb, var(--primary) 14%, transparent), transparent 65%)`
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
