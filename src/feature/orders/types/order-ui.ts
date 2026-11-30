
export interface OrderProductUI {
  id: string;
  name: string;
  image: string;
  rating: number;
  ratingCount: number;
  price: number;
  quantity: number;
}

export interface OrderUI {
  id: string;
  createdAt: string;
  totalPrice: number;

  paymentMethod: string;
  paymentStatus: "paid" | "pending" | "failed";

  deliveryStatus: "pending" | "delivered" | "cancelled";

  orderStatus: "in-progress" | "cancelled" | "done";

  items: OrderProductUI[];
}
