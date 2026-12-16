export type OrderStatus = "in-progress" | "cancelled" | "done" | "unknown";
export type PaymentStatus = "paid" | "pending" | "processing" | "failed" | "unknown";
export type DeliveryStatus = "pending" | "shipped" | "delivered" | "cancelled" | "unknown";

export interface OrderProductUI {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  rating: number | null;
}

export interface OrderUI {
  id: string;
  createdAt: string;
  totalPrice: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  deliveryStatus: DeliveryStatus | null;
  address: string;
  phone: string;
  notes: string | null;
  items: OrderProductUI[];
}
