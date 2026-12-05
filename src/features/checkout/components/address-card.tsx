"use client";

import { Phone } from "lucide-react";

import type { Address } from "@/lib/api/addresses";
import { cn } from "@/lib/utils";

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
        "flex w-full flex-col gap-2 rounded-lg border px-4 py-3 text-start transition-colors outline-none",
        "focus-visible:ring-ring/50 focus-visible:ring-3",
        isSelected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background hover:bg-muted",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-2xl font-semibold capitalize">
          {address.city}
        </span>

        {address.phone && (
          <span
            className="flex items-center gap-2 text-lg font-medium"
            dir="ltr"
          >
            <span
              className={cn(
                "flex size-8.25 items-center justify-center rounded-full",
                isSelected
                  ? "bg-primary-foreground text-primary"
                  : "bg-primary text-primary-foreground",
              )}
            >
              <Phone aria-hidden className="size-5" />
            </span>
            {address.phone}
          </span>
        )}
      </div>

      <span
        dir="auto"
        className={cn(
          "w-fit rounded-full px-3 py-1 text-base leading-none font-medium",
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