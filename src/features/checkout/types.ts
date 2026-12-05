export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";

export type CheckoutDraft = {
  addressId: string | null;
  couponCode: string | null;
  paymentMethod: PaymentMethod | null;
};
