import type { DeliveryStatus, OrderStatus, PaymentStatus } from "../types/order-ui";

export const ORDER_STATUS_MESSAGE_KEYS: Record<OrderStatus, string> = {
  "in-progress": "orders_in_progress",
  cancelled: "orders_cancelled",
  done: "orders_done",
  unknown: "orders_unknown",
};

export const PAYMENT_STATUS_MESSAGE_KEYS: Record<PaymentStatus, string> = {
  paid: "orders_paid",
  pending: "orders_pending",
  processing: "orders_processing",
  failed: "orders_failed",
  unknown: "orders_unknown",
};

export const DELIVERY_STATUS_MESSAGE_KEYS: Record<DeliveryStatus, string> = {
  pending: "orders_pending",
  shipped: "orders_in_progress",
  delivered: "orders_done",
  cancelled: "orders_cancelled",
  unknown: "orders_unknown",
};

export const ORDER_STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  "in-progress": "bg-info-faint text-info",
  cancelled: "bg-danger-faint text-danger",
  done: "bg-success-faint text-success",
  unknown: "bg-muted text-subtle",
};

export const PAYMENT_STATUS_BADGE_CLASSES: Record<PaymentStatus, string> = {
  paid: "bg-success text-inverse",
  pending: "bg-warning-faint text-warning",
  processing: "bg-info-faint text-info",
  failed: "bg-danger-faint text-danger",
  unknown: "bg-muted text-subtle",
};

export const DELIVERY_STATUS_BADGE_CLASSES: Record<DeliveryStatus, string> = {
  pending: "bg-warning-faint text-warning",
  shipped: "bg-info-faint text-info",
  delivered: "bg-success-faint text-success",
  cancelled: "bg-danger-faint text-danger",
  unknown: "bg-muted text-subtle",
};


