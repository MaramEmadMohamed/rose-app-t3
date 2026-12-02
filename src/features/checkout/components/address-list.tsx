"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { AddNewAddressButton } from "@/components/addresses/add-new-address-button";
import { Button } from "@/components/ui/button";
import { useAddresses } from "@/hooks/use-addresses";
import { useRouter } from "@/i18n/navigation";

import { useCheckout } from "../checkout-context";
import { AddressCard } from "./address-card";

export function AddressList() {
  const t = useTranslations("Checkout.shipping");
  const router = useRouter();
  const { addressId, setAddressId } = useCheckout();
  const { data: addresses = [], isLoading, isError } = useAddresses();

  const [pickedId, setPickedId] = useState<string | null>(addressId);

  // لو اليوزر لسه ما اختارش، الـ primary هو الافتراضي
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

      <div className="flex flex-col gap-3">
        {isLoading ? (
          <p className="text-sm text-muted-foreground">{t("loading")}</p>
        ) : isError ? (
          <p className="text-destructive">{t("loadError")}</p>
        ) : addresses.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("empty")}</p>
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

      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        {t("or")}
        <span className="h-px flex-1 bg-border" />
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