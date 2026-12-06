"use client";

import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

import { AddressesDialog } from "@/components/addresses/addresses-dialog";
import { Button } from "@/components/ui/button";

type MyAddressesButtonProps = {
  className?: string;
};

// Opens the dialog on the saved addresses list, where the user can add, edit
// and delete. AddNewAddressButton opens the same dialog on the add form.
export function MyAddressesButton({ className }: MyAddressesButtonProps) {
  // Translation
  const t = useTranslations("Addresses");

  return (
    <AddressesDialog
      startWith="list"
      trigger={
        <Button type="button" variant="outline" className={className}>
          <MapPin aria-hidden className="size-4.5" />
          {t("title")}
        </Button>
      }
    />
  );
}
