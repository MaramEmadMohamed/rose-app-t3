
import type { OrderUI } from "../types/order-ui";
import { OrderItems } from "./order-items";

interface OrderCardProps {
  order: OrderUI;
}

const orderStatusLabels: Record<OrderUI["orderStatus"], string> = {
  "in-progress": "In Progress",
  cancelled: "Cancelled",
  done: "Done",
};

const paymentStatusLabels: Record<OrderUI["paymentStatus"], string> = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
};

const deliveryStatusLabels: Record<OrderUI["deliveryStatus"], string> = {
  pending: "Pending",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function OrderCard({ order }: OrderCardProps) {
  const createdAt = new Date(order.createdAt);

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card">
      {/* Order Header */}
      <header className="flex flex-wrap items-center justify-between gap-3 bg-primary px-4 py-3 text-primary-foreground">
        <h2 className="text-sm font-semibold">
          Order #{order.id}
        </h2>

        <time
          dateTime={order.createdAt}
          className="text-xs"
        >
          Created at: {createdAt.toLocaleString()}
        </time>
      </header>

      {/* Order Summary */}
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">
            Total Price:{" "}
            <span className="text-base">
              {order.totalPrice.toLocaleString()} EGP
            </span>
          </p>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">Status:</span>

            <span className="rounded-full bg-secondary px-3 py-1 font-medium text-secondary-foreground">
              {orderStatusLabels[order.orderStatus]}
            </span>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <p className="text-muted-foreground">
            Payment Method:{" "}
            <span className="text-foreground">
              {order.paymentMethod}
            </span>
          </p>

          <p className="text-muted-foreground">
            Payment Status:{" "}
            <span className="text-foreground">
              {paymentStatusLabels[order.paymentStatus]}
            </span>
          </p>

          <p className="text-muted-foreground">
            Delivery Status:{" "}
            <span className="text-foreground">
              {deliveryStatusLabels[order.deliveryStatus]}
            </span>
          </p>
        </div>
      </div>
        <div className="px-4 pb-4">
    <OrderItems items={order.items} />
  </div>
    </article>
  );
}
