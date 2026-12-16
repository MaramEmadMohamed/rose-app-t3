"use client";

import { Check, MapPin, PenLine, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { DeleteAddressDialog } from "@/components/addresses/delete-address-dialog";
import { Button } from "@/components/ui/button";
import type { Address } from "@/lib/api/addresses";
import { cn } from "@/lib/utils";

type AddressCardProps = {
  address: Address;
  onEdit: (address: Address) => void;
  onSelect: (address: Address) => void;
  isSelecting: boolean;
};

export function AddressCard({
  address,
  onEdit,
  onSelect,
  isSelecting,
}: AddressCardProps) {
  // Translation
  const t = useTranslations("Addresses");

  return (
    <li
      className={cn(
        "border-soft relative flex flex-col gap-4 rounded-[12px] border ps-4 pe-9 pt-6 pb-5",
        // The red border marks the address orders go to, like the Work card in Figma.
        address.isPrimary && "border-primary-saturated",
      )}
    >
      {/* The name sits on the card border, like in Figma. */}
      <h3 className="bg-popover text-primary-saturated absolute start-3 -top-4.5 p-1.5 text-2xl leading-none font-semibold">
        {address.title}
      </h3>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-plain flex items-center gap-2.5 text-2xl leading-none font-semibold">
          <span className="bg-success text-inverse flex size-8.25 items-center justify-center rounded-full">
            <MapPin aria-hidden className="size-5" />
          </span>
          <span dir="auto">{address.city}</span>
        </p>

        {address.phone && (
          <p
            dir="ltr"
            className="text-default flex items-center gap-1.5 text-lg leading-none font-medium"
          >
            <Phone aria-hidden className="text-plain size-6" />
            {address.phone}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* dir="auto": an English address keeps its number at the start, even on the Arabic page. */}
        <p
          dir="auto"
          className="bg-muted text-plain rounded-full px-3 py-1 text-base leading-none font-medium"
        >
          {address.street}
        </p>

        {/* Only this button changes the delivery address, so a click by
            mistake anywhere else on the card changes nothing. */}
        {address.isPrimary ? (
          <p className="text-primary-saturated flex items-center gap-1.5 text-base font-semibold">
            <Check aria-hidden className="size-5" />
            {t("deliveringHere")}
          </p>
        ) : (
          <Button
            type="button"
            aria-label={t("deliverHere", { title: address.title })}
            disabled={isSelecting}
            onClick={() => onSelect(address)}
            className="bg-primary-fade text-primary-saturated hover:bg-primary-faint h-9 cursor-pointer rounded-xl px-4 text-base font-semibold"
          >
            {t("deliverHereButton")}
          </Button>
        )}
      </div>

      <div className="absolute -end-4.5 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={t("editAddress", { title: address.title })}
          onClick={() => onEdit(address)}
          className="border-default bg-subtle text-plain cursor-pointer rounded-full"
        >
          <PenLine aria-hidden className="size-4.5" />
        </Button>
        <DeleteAddressDialog
          addressId={address.id}
          addressTitle={address.title}
        />
      </div>
    </li>
  );
}
