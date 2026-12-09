"use client";

import { Trash, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useDeleteAddress } from "@/hooks/use-delete-address";

type DeleteAddressDialogProps = {
  addressId: string;
  addressTitle: string;
};

export function DeleteAddressDialog({
  addressId,
  addressTitle,
}: DeleteAddressDialogProps) {
  // Translation
  const t = useTranslations("Addresses");

  // State
  const [isOpen, setIsOpen] = useState(false);

  // Mutation
  const deleteAddress = useDeleteAddress();

  // Functions
  function confirmDelete() {
    deleteAddress.mutate(addressId, { onSuccess: () => setIsOpen(false) });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            size="icon-lg"
            aria-label={t("deleteAddress", { title: addressTitle })}
            className="bg-danger text-inverse hover:bg-danger-saturated cursor-pointer rounded-full"
          />
        }
      >
        <Trash2 aria-hidden className="size-4.5" />
      </DialogTrigger>

      {/* The X comes from the shared dialog, which has no hand cursor, so the cursor is set from here. */}
      <DialogContent className="flex flex-col items-center gap-7.5 rounded-2xl p-6 pt-18 sm:max-w-118.5 [&_[data-slot=dialog-close]]:cursor-pointer">
        <span className="bg-muted flex size-26.25 items-center justify-center rounded-full">
          <span className="bg-soft text-plain flex size-17.5 items-center justify-center rounded-full">
            <Trash aria-hidden className="size-7.25" />
          </span>
        </span>

        <DialogTitle className="text-plain text-center text-xl leading-none font-semibold">
          {t("deleteQuestion")}
        </DialogTitle>

        <div className="mt-12 grid w-full grid-cols-2 gap-2.5">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="border-default bg-subtle text-plain h-11 cursor-pointer rounded-xl text-base"
              />
            }
          >
            {t("cancel")}
          </DialogClose>
          <Button
            type="button"
            disabled={deleteAddress.isPending}
            onClick={confirmDelete}
            className="bg-danger text-inverse hover:bg-danger-saturated h-11 cursor-pointer rounded-xl text-base"
          >
            {t("confirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
