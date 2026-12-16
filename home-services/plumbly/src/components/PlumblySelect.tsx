"use client";

import { Select } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "@/components/Icons";

export interface SelectOption {
  value: string;
  label: string;
}

interface PlumblySelectProps {
  value: string;
  onValueChange: (value: string) => void;
  options: readonly SelectOption[];
  placeholder?: string;
  ariaLabel?: string;
  variant?: "olive-bar" | "form";
}

/**
 * Accessible Base UI Select primitive styled to match Plumbly's warm rounded design system.
 */
export function PlumblySelect({
  value,
  onValueChange,
  options,
  placeholder = "Select option...",
  ariaLabel,
  variant = "form",
}: PlumblySelectProps) {
  const triggerClasses =
    variant === "olive-bar"
      ? "inline-flex h-11 min-w-44 items-center justify-between gap-3 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      : "inline-flex h-11 w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface-soft px-3.5 text-sm text-foreground transition-colors hover:border-olive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive";

  const selectedLabel =
    options.find((opt) => opt.value === value)?.label ?? placeholder;

  return (
    <Select.Root
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next);
      }}
    >
      <Select.Trigger aria-label={ariaLabel} className={triggerClasses}>
        <Select.Value>
          <span className={value ? "" : "opacity-65"}>{selectedLabel}</span>
        </Select.Value>
        <Select.Icon className="shrink-0 opacity-80">
          <ChevronDownIcon className="h-4 w-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} align="start" className="z-[90]">
          <Select.Popup className="min-w-[var(--anchor-width)] overflow-hidden rounded-2xl border border-border bg-surface p-1.5 text-foreground shadow-xl outline-none">
            <Select.List className="space-y-0.5">
              {options.map((opt) => (
                <Select.Item
                  key={opt.value}
                  value={opt.value}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-foreground outline-none select-none data-[highlighted]:bg-olive data-[highlighted]:text-olive-foreground data-[selected]:font-bold"
                >
                  <Select.ItemText>{opt.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <CheckIcon className="h-3.5 w-3.5" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
