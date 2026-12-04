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

const statusBadgeClasses: Record<OrderUI["orderStatus"], string> = {
  "in-progress": "bg-blue-100 text-blue-700",
  cancelled: "bg-red-100 text-red-700",
  done: "bg-emerald-100 text-emerald-700",
};

export function OrderCard({ order }: OrderCardProps) {
  const createdAt = new Date(order.createdAt);

  return (
    <article className="overflow-hidden rounded-lg border border-[#e6e6e6] bg-white text-[#252525] shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-[#ad252c] px-3 py-2 text-white">
        <h2 className="text-sm font-semibold">Order #{order.id}</h2>
        <time dateTime={order.createdAt} className="text-[10px] text-white/90">
          Created at: {createdAt.toLocaleString()}
        </time>
      </header>

      <div className="space-y-2 px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium sm:text-sm">
            Total Price: <span className="font-bold">{order.totalPrice.toLocaleString()} EGP</span>
            <span className={`ml-2 inline-flex rounded-full px-2 py-0.5 text-[9px] font-semibold ${order.paymentStatus === "paid" ? "bg-emerald-500 text-white" : "bg-amber-100 text-amber-800"}`}>
              {paymentStatusLabels[order.paymentStatus]}
            </span>
          </p>

          <div className="flex items-center gap-1.5 text-[10px]">
            <span className="text-[#777]">Status:</span>
            <span className={`rounded-full px-2 py-0.5 font-semibold ${statusBadgeClasses[order.orderStatus]}`}>
              {orderStatusLabels[order.orderStatus]}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-[#777]">
          <p>Payment Method: <span className="font-medium text-[#333]">{order.paymentMethod}</span></p>
          <p>Payment Status: <span className="font-medium text-[#333]">{paymentStatusLabels[order.paymentStatus]}</span></p>
          <p>Delivery Status: <span className="font-medium text-[#333]">{deliveryStatusLabels[order.deliveryStatus]}</span></p>
        </div>
      </div>

      <div className="px-3 pb-3 sm:px-4">
        <OrderItems items={order.items} />
      </div>
    </article>
  );
}
