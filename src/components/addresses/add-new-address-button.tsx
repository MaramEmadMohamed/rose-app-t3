"use client";

import { useTranslations } from "next-intl";

import { AddressesDialog } from "@/components/addresses/addresses-dialog";
import { ADD_ADDRESS_BUTTON_CLASS_NAME } from "@/components/addresses/address-styles";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AddNewAddressButtonProps = {
  className?: string;
};

// Shared with the checkout page: the "Add a New Address" button there opens
// this dialog straight on the add form.
export function AddNewAddressButton({ className }: AddNewAddressButtonProps) {
  // Translation
  const t = useTranslations("Addresses");

  return (
    <AddressesDialog
      startWith="add"
      trigger={
        <Button
          type="button"
          className={cn(ADD_ADDRESS_BUTTON_CLASS_NAME, className)}
        >
          {t("addNew")}
        </Button>
      }
    />
  );
}
