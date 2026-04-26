"use client";

import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/libs/utils";

type SelectValueType = string | number;

type SelectOption = {
  label: string;
  value: SelectValueType;
  disabled?: boolean;
};

type AppSelectProps = {
  options: SelectOption[];
  value?: SelectValueType;
  defaultValue?: SelectValueType;
  placeholder?: string;
  onValueChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  containerClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
};

export function AppSelect({
  options,
  value,
  defaultValue,
  placeholder = "Select option",
  onValueChange,
  error,
  disabled,
  containerClassName,
  triggerClassName,
  contentClassName,
}: AppSelectProps) {
  const hasError = Boolean(error);

  return (
    <div className={cn("w-full flex flex-col gap-1", containerClassName)}>
      <SelectPrimitive.Root
        value={value !== undefined ? String(value) : undefined}
        defaultValue={
          defaultValue !== undefined ? String(defaultValue) : undefined
        }
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <SelectPrimitive.Trigger
          className={cn(
            "flex w-full items-center justify-between rounded-md border px-2.5 py-2 text-sm",
            "bg-white dark:bg-transparent text-black dark:text-white",
            "focus:outline-none focus:border-blue-600",
            hasError ? "border-red-500" : "border-[#D9D9D9]",
            disabled && "cursor-not-allowed bg-gray-200/50 opacity-70",
            triggerClassName
          )}
        >
          <SelectPrimitive.Value placeholder={placeholder} />

          <SelectPrimitive.Icon asChild>
            <ChevronDown size={18} className="text-[#899CC9]" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            className={cn(
              "z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-md border bg-white shadow-md",
              "dark:bg-[#111827] dark:text-white",
              contentClassName
            )}
          >
            <SelectPrimitive.Viewport className="p-1">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={String(option.value)}
                  value={String(option.value)}
                  disabled={option.disabled}
                  className={cn(
                    "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none",
                    "focus:bg-gray-100 dark:focus:bg-gray-800",
                    "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  )}
                >
                  <span className="absolute left-2 flex h-4 w-4 items-center justify-center">
                    <SelectPrimitive.ItemIndicator>
                      <Check size={16} />
                    </SelectPrimitive.ItemIndicator>
                  </span>

                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>

      {hasError && (
        <p className="ml-3 text-xs font-medium text-red-500">{error}</p>
      )}
    </div>
  );
}