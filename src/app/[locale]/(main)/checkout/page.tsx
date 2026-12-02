import { getTranslations } from "next-intl/server";

import { getAddresses } from "@/features/checkout/api/get-addresses";
import { AddressList } from "@/features/checkout/components/address-list";
import type { Address } from "@/features/checkout/types";

export default async function CheckoutPage() {
  const t = await getTranslations("Checkout.shipping");

  let addresses: Address[] = [];
  let hasError = false;

  try {
    addresses = await getAddresses();
  } catch {
    hasError = true;
  }

  if (hasError) {
    return <p className="text-destructive">{t("loadError")}</p>;
  }

  return <AddressList />;
}