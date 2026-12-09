"use client";

import { useTranslations } from "next-intl";

import { AddressCard } from "@/components/addresses/address-card";
import { ADD_ADDRESS_BUTTON_CLASS_NAME } from "@/components/addresses/address-styles";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useAddresses } from "@/hooks/use-addresses";
import type { Address } from "@/lib/api/addresses";

type AddressListProps = {
  onAdd: () => void;
  onEdit: (address: Address) => void;
  onSelect: (address: Address) => void;
  isSelecting: boolean;
};

export function AddressList({
  onAdd,
  onEdit,
  onSelect,
  isSelecting,
}: AddressListProps) {
  // Translation
  const t = useTranslations("Addresses");

  // Query
  const { data: addresses = [], isLoading, isError } = useAddresses();

  // Functions
  function renderAddresses() {
    if (isLoading) {
      return <p className="text-soft text-center">{t("loading")}</p>;
    }

    // A failed refetch keeps the old list, so the error shows only when
    // there is no list to show.
    if (isError && addresses.length === 0) {
      return (
        <p role="alert" className="text-danger text-center">
          {t("loadError")}
        </p>
      );
    }

    if (addresses.length === 0) {
      return <p className="text-soft text-center">{t("empty")}</p>;
    }

    // pe-4 leaves room for the buttons that sit on each card's border.
    return (
      <ul className="flex flex-col gap-9 pe-4">
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            onEdit={onEdit}
            onSelect={onSelect}
            isSelecting={isSelecting}
          />
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-9">
      <div className="border-muted flex flex-wrap items-center justify-between gap-4 border-b pb-3">
        <DialogTitle className="text-plain text-3xl leading-none font-bold">
          {t("title")}
        </DialogTitle>
        <Button
          type="button"
          onClick={onAdd}
          className={ADD_ADDRESS_BUTTON_CLASS_NAME}
        >
          {t("addNew")}
        </Button>
      </div>

      {renderAddresses()}
    </div>
  );
}
