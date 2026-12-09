"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

import { AddressesDialog } from "@/components/addresses/addresses-dialog";
import { useAddresses } from "@/hooks/use-addresses";
import type { Address } from "@/lib/api/addresses";
import { cn } from "@/lib/utils";

import { HEADER_CONTROL_CLASS_NAME } from "./header-styles";

// Orders go to the primary address. If none is marked, the first one shows.
function getDeliveryAddress(addresses: Address[]) {
  return addresses.find((address) => address.isPrimary) ?? addresses[0];
}

// Opens the addresses dialog on the list, where the user adds, edits and
// deletes. It doesn't pick an address for an order; checkout does that.
// Guests get a 401 from /api/addresses, so the button stays hidden for them.
export function DeliveryAddressButton() {
  // Translation
  const t = useTranslations("Addresses");

  // Query
  const { data: addresses } = useAddresses();

  if (!addresses) return null;

  // Variables
  const deliveryAddress = getDeliveryAddress(addresses);
  const addressText = deliveryAddress
    ? `${deliveryAddress.title} - ${deliveryAddress.city}`
    : t("addDeliveryAddress");

  return (
    <AddressesDialog
      startWith="list"
      trigger={
        <button
          type="button"
          className={cn(
            "text-plain flex shrink-0 items-center gap-1.5 px-1 text-start",
            HEADER_CONTROL_CLASS_NAME,
          )}
        >
          <MapPin aria-hidden="true" className="size-5 shrink-0" />
          <span className="flex flex-col">
            <span className="text-soft text-xs">{t("deliverTo")}</span>
            <span className="max-w-40 truncate text-sm font-medium">
              {addressText}
            </span>
          </span>
          <ChevronDown aria-hidden="true" className="size-4 shrink-0" />
        </button>
      }
    />
  );
}
