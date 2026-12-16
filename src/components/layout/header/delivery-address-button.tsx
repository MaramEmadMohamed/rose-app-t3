"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { SessionProvider, useSession } from "next-auth/react";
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

// Opens the addresses dialog on the list, where the user picks the address
// orders go to, or adds, edits and deletes one.
function DeliveryAddressContent() {
  // Translation
  const t = useTranslations("Addresses");

  // Session
  const { status } = useSession();

  // Query
  // A guest would only get a 401, so the list is asked for after login only.
  const { data: addresses } = useAddresses({
    enabled: status === "authenticated",
  });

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

// useSession needs a SessionProvider above it, and the layout has none yet,
// so the button brings its own. Remove it once the layout gets one.
export function DeliveryAddressButton() {
  return (
    <SessionProvider>
      <DeliveryAddressContent />
    </SessionProvider>
  );
}
