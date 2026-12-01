"use client";

import { useTranslations } from "next-intl";

import { AddressesDialog } from "@/components/addresses/addresses-dialog";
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
          size="lg"
          className={cn(
            "bg-primary-fade text-primary-saturated hover:bg-primary-faint",
            className,
          )}
        >
          {t("addNew")}
        </Button>
      }
    />
  );
}
