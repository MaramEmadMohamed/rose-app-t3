"use client";

import { Phone } from "lucide-react";

import { cn } from "@/lib/utils";

import type { Address } from "@/lib/api/addresses";
type AddressCardProps = {
  address: Address;
  isSelected: boolean;
  onSelect: (id: string) => void;
};

export function AddressCard({
  address,
  isSelected,
  onSelect,
}: AddressCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(address.id)}
      aria-pressed={isSelected}
      className={cn(
        "flex w-full flex-col gap-1.5 rounded-lg border px-4 py-3 text-start transition-colors outline-none",
        "focus-visible:ring-ring/50 focus-visible:ring-3",
        isSelected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background hover:bg-muted",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-semibold capitalize">
          {address.city}
        </span>

        <span className="flex items-center gap-2 text-sm" dir="ltr">
          <span
            className={cn(
              "flex size-6 items-center justify-center rounded-full",
              isSelected
                ? "bg-primary-foreground text-primary"
                : "bg-primary text-primary-foreground",
            )}
          >
            <Phone className="size-3.5" />
          </span>
          {address.phone}
        </span>
      </div>

      <span
        className={cn(
          "w-fit rounded-full px-2.5 py-0.5 text-xs",
          isSelected
            ? "bg-black/70 text-white"
            : "bg-muted text-muted-foreground",
        )}
      >
        {address.street}
      </span>
    </button>
  );
}
