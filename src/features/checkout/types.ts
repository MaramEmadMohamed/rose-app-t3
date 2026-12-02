export type Address = {
  id: string;
  title: string;
  isPrimary: boolean;
  city: string;
  street: string;
  phone: string;
  latitude: string;
  longitude: string;
};
export type PaymentMethod = "CASH_ON_DELIVERY" | "CREDIT_CARD";

export type CheckoutDraft = {
  addressId: string | null;
  couponCode: string | null;
  paymentMethod: PaymentMethod | null;
};