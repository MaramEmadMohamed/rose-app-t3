import type { OrderApi } from "../types/order-api";
import type { DeliveryStatus, OrderStatus, OrderUI, PaymentStatus } from "../types/order-ui";

function mapOrderStatus(status: string): OrderStatus {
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
}

function mapPaymentStatus(status: string): PaymentStatus {
  switch (status.toUpperCase()) {
    case "PAID": return "paid";
    case "PENDING": return "pending";
    case "PROCESSING": return "processing";
    case "FAILED": return "failed";
    default: return "unknown";
  }
}

function mapDeliveryStatus(status?: string | null): DeliveryStatus | null {
  if (!status) return null;
  switch (status.toUpperCase()) {
    case "PENDING": return "pending";
    case "SHIPPED":
    case "IN_TRANSIT": return "shipped";
    case "DELIVERED": return "delivered";
    case "CANCELLED":
    case "CANCELED": return "cancelled";
    default: return "unknown";
  }
}

export function mapOrderToUI(order: OrderApi): OrderUI {
  return {
    id: order.id,
    createdAt: order.createdAt,
    totalPrice: Number(order.total),
    paymentMethod: order.paymentMethod,
    paymentStatus: mapPaymentStatus(order.paymentStatus),
    orderStatus: mapOrderStatus(order.status),
    deliveryStatus: mapDeliveryStatus(order.deliveryStatus),
    address: [order.address?.city, order.address?.street].filter(Boolean).join(", "),
    phone: order.address?.phone ?? "",
    notes: order.notes,
    items: order.orderItems.map((item) => ({
      id: item.id,
      name: item.product.title,
      image: item.product.cover,
      price: Number(item.price),
      quantity: item.quantity,
      rating: item.rating ?? item.product.rating ?? null,
    })),
  };
}

export function mapOrdersToUI(orders: OrderApi[]): OrderUI[] {
  return orders.map(mapOrderToUI);
}
