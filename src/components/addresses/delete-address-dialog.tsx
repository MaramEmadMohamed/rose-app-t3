"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAddressActions } from "@/hooks/use-addresses";

type DeleteAddressDialogProps = {
  addressId: string;
};

export function DeleteAddressDialog({ addressId }: DeleteAddressDialogProps) {
  // Translation
  const t = useTranslations("Addresses");

  // Mutation
  const { deleteAddress } = useAddressActions();

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            size="icon-lg"
            aria-label={t("deleteAddress")}
            className="bg-danger text-inverse hover:bg-danger-saturated rounded-full"
          />
        }
      >
        <Trash2 aria-hidden />
      </DialogTrigger>

      <DialogContent className="flex flex-col items-center gap-8 rounded-2xl p-6 sm:max-w-sm">
        <span className="bg-subtle flex size-22 items-center justify-center rounded-full">
          <span className="bg-muted text-soft flex size-16 items-center justify-center rounded-full">
            <Trash2 aria-hidden className="size-7" />
          </span>
        </span>

        <DialogTitle className="text-plain text-center text-lg font-medium">
          {t("deleteQuestion")}
        </DialogTitle>

        <div className="grid w-full grid-cols-2 gap-2">
          <DialogClose
            render={<Button type="button" variant="outline" size="lg" />}
          >
            {t("cancel")}
          </DialogClose>
          <Button
            type="button"
            size="lg"
            disabled={deleteAddress.isPending}
            onClick={() => deleteAddress.mutate(addressId)}
            className="bg-danger text-inverse hover:bg-danger-saturated"
          >
            {t("confirm")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
