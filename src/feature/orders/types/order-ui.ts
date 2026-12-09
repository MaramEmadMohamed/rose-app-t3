
export type OrderStatus =
  | "in-progress"
  | "cancelled"
  | "done"
  | "unknown";

export type PaymentStatus =
  | "paid"
  | "pending"
  | "processing"
  | "failed"
  | "unknown";

export interface OrderProductUI {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderUI {
  id: string;
  createdAt: string;
  totalPrice: number;

  paymentMethod: string;
  paymentStatus: PaymentStatus;

  orderStatus: OrderStatus;

  address: string;
  phone: string;
  notes: string | null;

  items: OrderProductUI[];
}
