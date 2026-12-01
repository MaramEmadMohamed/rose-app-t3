"use client";

import { MapPin, Pencil, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { DeleteAddressDialog } from "@/components/addresses/delete-address-dialog";
import { Button } from "@/components/ui/button";
import type { Address } from "@/lib/api/addresses";

type AddressCardProps = {
  address: Address;
  onEdit: (address: Address) => void;
};

export function AddressCard({ address, onEdit }: AddressCardProps) {
  // Translation
  const t = useTranslations("Addresses");

  return (
    <li className="flex items-center gap-3">
      <fieldset className="border-muted flex min-w-0 flex-1 flex-col gap-3 rounded-2xl border px-4 pb-4">
        <legend className="text-primary-saturated px-2 text-2xl font-semibold">
          {address.title}
        </legend>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-plain flex items-center gap-3 text-2xl font-medium">
            <span className="bg-success text-inverse flex size-9 items-center justify-center rounded-full">
              <MapPin aria-hidden className="size-5" />
            </span>
            {address.city}
          </p>

          {address.phone && (
            <p dir="ltr" className="text-soft flex items-center gap-2 text-lg">
              <Phone aria-hidden className="size-5" />
              {address.phone}
            </p>
          )}
        </div>

        <p className="bg-subtle text-soft self-start rounded-md px-2.5 py-1">
          {address.street}
        </p>
      </fieldset>

      <div className="flex flex-col gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          aria-label={t("editAddress")}
          onClick={() => onEdit(address)}
          className="rounded-full"
        >
          <Pencil aria-hidden />
        </Button>
        <DeleteAddressDialog addressId={address.id} />
      </div>
    </li>
  );
}
