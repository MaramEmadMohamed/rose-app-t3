"use client";

import { ArrowRight, Banknote, CreditCard } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { useCheckout } from "../checkout-context";
import type { PaymentMethod } from "../types";
import { useRequireAddress } from "../hooks/use-require-address";
const METHODS: { value: PaymentMethod; icon: typeof Banknote; key: string }[] =
  [
    { value: "CASH_ON_DELIVERY", icon: Banknote, key: "cash" },
    { value: "CREDIT_CARD", icon: CreditCard, key: "card" },
  ];

export function PaymentMethods() {
  const t = useTranslations("Checkout.payment");
  const router = useRouter();
  const addressId = useRequireAddress();
  const { paymentMethod, setPaymentMethod } = useCheckout();

  function handleCheckout() {
    if (!paymentMethod) return;
  }
  if (!addressId) return null;
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => router.push("/checkout")}
        >
          <ArrowRight className="rotate-180 rtl:rotate-0" />
          {t("back")}
        </Button>
        <h2 className="text-2xl font-semibold">{t("title")}</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {METHODS.map(({ value, icon: Icon, key }) => {
          const isSelected = paymentMethod === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setPaymentMethod(value)}
              aria-pressed={isSelected}
              className={cn(
                "flex flex-col items-center gap-3 rounded-lg border p-8 text-center transition-colors",
                isSelected && "border-primary bg-primary/5",
              )}
            >
              <Icon className="size-20 stroke-1" />
              <span
                className={cn(
                  "text-lg font-semibold",
                  isSelected && "text-primary",
                )}
              >
                {t(`${key}.title`)}
              </span>
              <span className="text-muted-foreground text-xs">
                {t(`${key}.description`)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-end border-t pt-4">
        <Button disabled={!paymentMethod} onClick={handleCheckout}>
          {t("checkout")}
          <ArrowRight className="rtl:rotate-180" />
        </Button>
      </div>
    </section>
  );
}
