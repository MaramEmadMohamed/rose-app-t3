"use client";

import { useTranslations } from "next-intl";

import { AddressCard } from "@/components/addresses/address-card";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";
import { useAddresses } from "@/hooks/use-addresses";
import type { Address } from "@/lib/api/addresses";

type AddressListProps = {
  onAdd: () => void;
  onEdit: (address: Address) => void;
};

export function AddressList({ onAdd, onEdit }: AddressListProps) {
  // Translation
  const t = useTranslations("Addresses");

  // Query
  const { data: addresses, isPending, isError } = useAddresses();

  // Functions
  function renderAddresses() {
    if (isPending) {
      return <p className="text-soft text-center">{t("loading")}</p>;
    }

    if (isError) {
      return (
        <p role="alert" className="text-danger text-center">
          {t("loadError")}
        </p>
      );
    }

    if (addresses.length === 0) {
      return <p className="text-soft text-center">{t("empty")}</p>;
    }

    return (
      <ul className="flex flex-col gap-6">
        {addresses.map((address) => (
          <AddressCard key={address.id} address={address} onEdit={onEdit} />
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-9">
      <div className="border-muted flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <DialogTitle className="text-plain text-3xl font-semibold">
          {t("title")}
        </DialogTitle>
        <Button
          type="button"
          size="lg"
          onClick={onAdd}
          className="bg-primary-fade text-primary-saturated hover:bg-primary-faint"
        >
          {t("addNew")}
        </Button>
      </div>

      {renderAddresses()}
    </div>
  );
}
