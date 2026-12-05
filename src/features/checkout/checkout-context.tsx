"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { CheckoutDraft, PaymentMethod } from "./types";

type CheckoutContextValue = CheckoutDraft & {
  setAddressId: (id: string | null) => void;
  setCouponCode: (code: string | null) => void;
  setPaymentMethod: (method: PaymentMethod | null) => void;
  reset: () => void;
};

const INITIAL_DRAFT: CheckoutDraft = {
  addressId: null,
  couponCode: null,
  paymentMethod: null,
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<CheckoutDraft>(INITIAL_DRAFT);

  const setAddressId = useCallback(
    (addressId: string | null) => setDraft((prev) => ({ ...prev, addressId })),
    [],
  );
  const setCouponCode = useCallback(
    (couponCode: string | null) => setDraft((prev) => ({ ...prev, couponCode })),
    [],
  );
  const setPaymentMethod = useCallback(
    (paymentMethod: PaymentMethod | null) =>
      setDraft((prev) => ({ ...prev, paymentMethod })),
    [],
  );
  const reset = useCallback(() => setDraft(INITIAL_DRAFT), []);

  const value = useMemo(
    () => ({
      ...draft,
      setAddressId,
      setCouponCode,
      setPaymentMethod,
      reset,
    }),
    [draft, setAddressId, setCouponCode, setPaymentMethod, reset],
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used inside <CheckoutProvider>");
  }
  return context;
}