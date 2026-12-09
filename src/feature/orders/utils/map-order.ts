
import type { OrderApi } from "../types/order-api";
import type {
  OrderUI,
  OrderStatus,
  PaymentStatus,
} from "../types/order-ui";

const mapOrderStatus = (status: string): OrderStatus => {
  switch (status.toUpperCase()) {
    case "PENDING":
    case "PROCESSING":
    case "CONFIRMED":
    case "SHIPPED":
      return "in-progress";

    case "CANCELLED":
    case "CANCELED":
      return "cancelled";

    case "COMPLETED":
    case "DELIVERED":
      return "done";

    default:
      return "unknown";
  }
};

const mapPaymentStatus = (status: string): PaymentStatus => {
  switch (status.toUpperCase()) {
    case "PAID":
      return "paid";

    case "PENDING":
      return "pending";

    case "PROCESSING":
      return "processing";

    case "FAILED":
      return "failed";

    default:
      return "unknown";
  }
};

const mapPaymentMethod = (method: string): string => {
  switch (method.toUpperCase()) {
    case "CREDIT_CARD":
      return "Credit Card";

    case "CASH":
      return "Cash";

    default:
      return method.replaceAll("_", " ");
  }
};

export function mapOrderToUI(order: OrderApi): OrderUI {
  return {
    id: order.id,
    createdAt: order.createdAt,

    totalPrice: Number(order.total),

    paymentMethod: mapPaymentMethod(order.paymentMethod),
    paymentStatus: mapPaymentStatus(order.paymentStatus),

    orderStatus: mapOrderStatus(order.status),

    address: [
      order.address?.city,
      order.address?.street,
    ]
      .filter(Boolean)
      .join(", "),

    phone: order.address?.phone ?? "",

    notes: order.notes,

    items: order.orderItems.map((item) => ({
      id: item.id,
      name: item.product.title,
      image: item.product.cover,
      price: Number(item.price),
      quantity: item.quantity,
    })),
  };
}

export function mapOrdersToUI(orders: OrderApi[]): OrderUI[] {
  return orders.map(mapOrderToUI);
}
