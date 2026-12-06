"use client";

import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useClearWishlist } from "@/hooks/use-clear-wishlist";
import { cn } from "@/lib/utils";

const DIALOG_BUTTON_CLASS_NAME = "h-11 rounded-lg px-6 text-base";

type ClearWishlistButtonProps = {
  disabled: boolean;
};

export function ClearWishlistButton({ disabled }: ClearWishlistButtonProps) {
  // Translation
  const t = useTranslations("Wishlist");

  // State
  const [isOpen, setIsOpen] = useState(false);

  // Mutation
  const clearWishlist = useClearWishlist();

  // Functions
  // The dialog stays open until the request is done, then closes itself.
  function confirmClear() {
    clearWishlist.mutate(undefined, { onSuccess: () => setIsOpen(false) });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            disabled={disabled}
            className="bg-danger text-inverse hover:bg-danger-saturated disabled:bg-danger-fade disabled:text-danger h-11 gap-2.5 px-4 text-base disabled:opacity-100"
          />
        }
      >
        <Trash2 aria-hidden="true" className="size-4" />
        {t("clear")}
      </DialogTrigger>

      <DialogContent className="rounded-2xl p-6 sm:max-w-104">
        <DialogTitle className="text-plain text-xl leading-snug font-semibold">
          {t("clearQuestion")}
        </DialogTitle>

        <DialogFooter className="mt-2">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className={DIALOG_BUTTON_CLASS_NAME}
              />
            }
          >
            {t("cancel")}
          </DialogClose>
          <Button
            type="button"
            disabled={clearWishlist.isPending}
            onClick={confirmClear}
            className={cn(
              "bg-danger text-inverse hover:bg-danger-saturated",
              DIALOG_BUTTON_CLASS_NAME,
            )}
          >
            {t("clearConfirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
