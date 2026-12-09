"use client";

import { useState } from "react";

import { AddressForm } from "@/components/addresses/address-form";
import { AddressList } from "@/components/addresses/address-list";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useSetPrimaryAddress } from "@/hooks/use-set-primary-address";
import type { Address } from "@/lib/api/addresses";

type AddressesView =
  { name: "list" } | { name: "add" } | { name: "edit"; address: Address };

type AddressesDialogProps = {
  trigger: React.ReactElement;
  startWith?: "list" | "add";
};

function getStartView(startWith: "list" | "add"): AddressesView {
  return startWith === "add" ? { name: "add" } : { name: "list" };
}

// One dialog for the whole flow: the list, the add form and the edit form.
// The checkout page opens it straight on the add form.
export function AddressesDialog({
  trigger,
  startWith = "list",
}: AddressesDialogProps) {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<AddressesView>(() =>
    getStartView(startWith),
  );

  // Mutation
  const setPrimaryAddress = useSetPrimaryAddress();

  // Functions
  function handleOpenChange(open: boolean) {
    setIsOpen(open);
    if (open) setView(getStartView(startWith));
  }

  function handleFormDone() {
    if (startWith === "add") {
      setIsOpen(false);
      return;
    }

    setView({ name: "list" });
  }

  // Picking an address in the list makes it the one orders go to.
  function selectAddress(address: Address) {
    if (address.isPrimary) {
      setIsOpen(false);
      return;
    }

    setPrimaryAddress.mutate(address, {
      onSuccess: () => setIsOpen(false),
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger render={trigger} />

      {/* No X button here: Figma has none, and Esc or a click outside closes it. */}
      <DialogContent
        showCloseButton={false}
        className="max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:max-w-[850px]"
      >
        {view.name === "list" && (
          <AddressList
            onAdd={() => setView({ name: "add" })}
            onEdit={(address) => setView({ name: "edit", address })}
            onSelect={selectAddress}
            isSelecting={setPrimaryAddress.isPending}
          />
        )}

        {view.name !== "list" && (
          <AddressForm
            key={view.name === "edit" ? view.address.id : "add"}
            address={view.name === "edit" ? view.address : undefined}
            onDone={handleFormDone}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
