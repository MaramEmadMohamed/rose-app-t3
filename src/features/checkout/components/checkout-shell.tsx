"use client";

import type { ReactNode } from "react";

import { usePathname } from "@/i18n/navigation";

import { CheckoutStepper } from "./checkout-stepper";

export function CheckoutShell({ children }: { children: ReactNode }) {
  const pathname = usePathname(); 
  const currentStep = pathname.endsWith("/payment") ? 2 : 1;

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-8">
      <CheckoutStepper currentStep={currentStep} />
      {children}
    </main>
  );
}