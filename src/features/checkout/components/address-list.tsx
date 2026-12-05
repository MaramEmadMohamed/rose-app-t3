"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { AddNewAddressButton } from "@/components/addresses/add-new-address-button";
import { Button } from "@/components/ui/button";
import { useAddresses } from "@/hooks/use-addresses";
import { useRouter } from "@/i18n/navigation";
import type { Address } from "@/lib/api/addresses";

import { useCheckout } from "../checkout-context";
import { AddressCard } from "./address-card";

type AddressListProps = {
  initialAddresses?: Address[];
};

export function AddressList({ initialAddresses }: AddressListProps) {
  const t = useTranslations("Checkout.shipping");
  const router = useRouter();
  const { addressId, setAddressId } = useCheckout();
  const {
    data: addresses = [],
    isLoading,
    isError,
  } = useAddresses(initialAddresses);

  const [pickedId, setPickedId] = useState<string | null>(addressId);

  const selectedId =
    pickedId && addresses.some((a) => a.id === pickedId)
      ? pickedId
      : (addresses.find((a) => a.isPrimary)?.id ?? null);

  function handleNext() {
    if (!selectedId) return;
    setAddressId(selectedId);
    router.push("/checkout/payment");
  }

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">{t("title")}</h2>

      <div className="flex max-h-80 flex-col gap-3 overflow-y-auto pe-1">
        {isLoading ? (
          <p className="text-muted-foreground text-sm">{t("loading")}</p>
        ) : isError ? (
          <p className="text-destructive">{t("loadError")}</p>
        ) : addresses.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t("empty")}</p>
        ) : (
          addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              isSelected={address.id === selectedId}
              onSelect={setPickedId}
            />
          ))
        )}
      </div>

      <div className="text-muted-foreground flex items-center gap-3 text-sm">
        <span className="bg-border h-px flex-1" />
        {t("or")}
        <span className="bg-border h-px flex-1" />
      </div>

      <AddNewAddressButton />

      <div className="flex justify-end border-t pt-4">
        <Button disabled={!selectedId} onClick={handleNext}>
          {t("next")}
          <ArrowRight className="rtl:rotate-180" />
        </Button>
      </div>
    </section>
  );
}
