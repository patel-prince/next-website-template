"use client";

import { Select } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "@/components/Icons";

export interface SelectOption {
  value: string;
  label: string;
}

interface LeakLaughSelectProps {
  id?: string;
  value: string;
  onValueChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
}

export function LeakLaughSelect({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select a service...",
}: LeakLaughSelectProps) {
  const selectedLabel = options.find((opt) => opt.value === value)?.label;

  return (
    <Select.Root
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === "string") {
          onValueChange(nextValue);
        }
      }}
    >
      <Select.Trigger
        id={id}
        className="flex w-full items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2.5 text-left text-sm text-[var(--text-primary)] transition outline-none focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/20"
      >
        <Select.Value>
          <span
            className={
              selectedLabel
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-muted)]"
            }
          >
            {selectedLabel ?? placeholder}
          </span>
        </Select.Value>
        <Select.Icon className="ml-2 text-[var(--text-muted)]">
          <ChevronDownIcon className="h-4 w-4" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Positioner sideOffset={6} className="z-50">
          <Select.Popup className="min-w-[var(--anchor-width)] rounded border border-[var(--border-subtle)] bg-[var(--card-bg)] p-1 shadow-xl outline-none">
            <Select.List className="max-h-64 overflow-auto">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="flex cursor-pointer items-center justify-between rounded px-3 py-2 text-sm text-[var(--text-primary)] outline-none select-none data-[highlighted]:bg-[var(--brand-primary)] data-[highlighted]:text-white"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <CheckIcon className="h-4 w-4" />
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
