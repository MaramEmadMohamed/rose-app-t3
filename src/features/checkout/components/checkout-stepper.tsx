"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

const STEPS = ["shipping", "payment"] as const;

type CheckoutStepperProps = {
  currentStep: number; // 1-based
};

export function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  const t = useTranslations("Checkout");

  return (
    <ol className="flex w-full items-center" aria-label={t("stepperLabel")}>
      {STEPS.map((step, index) => {
        const number = index + 1;
        const isReached = number <= currentStep;

        return (
          <li
            key={step}
            className="flex flex-1 items-center"
            aria-current={number === currentStep ? "step" : undefined}
          >
            <span
              className={cn("h-0.5 flex-1", isReached ? "bg-primary" : "bg-border")}
            />
            <span
              className={cn(
                "flex size-4 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-medium",
                isReached
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground",
              )}
            >
              {number}
            </span>
            <span className="sr-only">{t(`steps.${step}`)}</span>
          </li>
        );
      })}
    </ol>
  );
}