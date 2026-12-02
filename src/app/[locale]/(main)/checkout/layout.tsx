import type { ReactNode } from "react";

import { CheckoutProvider } from "@/features/checkout/checkout-context";
import { CheckoutShell } from "@/features/checkout/components/checkout-shell";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    <CheckoutProvider>
      <CheckoutShell>{children}</CheckoutShell>
    </CheckoutProvider>
  );
}