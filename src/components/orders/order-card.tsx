"use client";

import { useLocale, useTranslations } from "next-intl";
import type { DeliveryStatus, OrderUI } from "@/services/orders/types/order-ui";
import {
  DELIVERY_STATUS_BADGE_CLASSES,
  DELIVERY_STATUS_MESSAGE_KEYS,
  ORDER_STATUS_BADGE_CLASSES,
  ORDER_STATUS_MESSAGE_KEYS,
  PAYMENT_STATUS_BADGE_CLASSES,
  PAYMENT_STATUS_MESSAGE_KEYS,
} from "@/services/orders/constants/order-status";
import { OrderItems } from "./order-items";

interface OrderCardProps {
  order: OrderUI;
}

export function OrderCard({ order }: OrderCardProps) {
  // Translation
  const t = useTranslations();
  // Variables
  const locale = useLocale();
  const createdAt = new Date(order.createdAt).toLocaleString(locale);
  const orderStatusKey = ORDER_STATUS_MESSAGE_KEYS[order.orderStatus];
  const paymentStatusKey = PAYMENT_STATUS_MESSAGE_KEYS[order.paymentStatus];
  const deliveryStatusKey = order.deliveryStatus
    ? DELIVERY_STATUS_MESSAGE_KEYS[order.deliveryStatus as DeliveryStatus]
    : null;

  return (
    <article className="overflow-hidden rounded-lg border border-default bg-plain text-default shadow-subtle-sm">
      <header className="flex flex-wrap items-center justify-between gap-2 bg-primary px-3 py-2 text-inverse">
        <h2 className="text-sm font-semibold">{t("orders_number", { number: order.id })}</h2>
        <time dateTime={order.createdAt} className="text-xs text-inverse/90">
          {t("orders_created_at", { date: createdAt })}
        </time>
      </header>

      <div className="space-y-3 px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-medium sm:text-sm">
            {t("orders_total_price")} <span className="font-bold">{order.totalPrice.toLocaleString(locale)} {t("orders_currency")}</span>
            {order.paymentStatus === "paid" && (
              <span className={`ms-2 inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${PAYMENT_STATUS_BADGE_CLASSES.paid}`}>
                {t("orders_paid")}
              </span>
            )}
          </p>
          <p className="flex items-center gap-1.5 text-xs">
            <span className="text-subtle">{t("orders_status")}</span>
            <span className={`rounded-full px-2 py-0.5 font-semibold ${ORDER_STATUS_BADGE_CLASSES[order.orderStatus]}`}>
              {t(orderStatusKey)}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-subtle">
          <p>{t("orders_payment_method")} <span className="font-medium text-default">{t(order.paymentMethod.toUpperCase() === "CASH" ? "orders_cash" : order.paymentMethod.toUpperCase() === "CREDIT_CARD" ? "orders_credit_card" : "orders_unknown")}</span></p>
          {order.paymentStatus !== "paid" && <p>{t("orders_payment_status")} <span className="font-medium text-default">{t(paymentStatusKey)}</span></p>}
          {order.deliveryStatus && (
            <p>{t("orders_delivery_status")} <span className={`rounded-full px-2 py-0.5 font-semibold ${DELIVERY_STATUS_BADGE_CLASSES[order.deliveryStatus as DeliveryStatus]}`}>{t(deliveryStatusKey ?? "orders_unknown")}</span></p>
          )}
        </div>

        <div className="space-y-1 rounded-md bg-subtle p-2 text-xs">
          <p className="font-semibold text-primary">{t("orders_delivery_address")}</p>
          <p className="text-subtle">{order.address || t("orders_no_address")}</p>
          {order.phone && <p className="text-subtle">{t("orders_phone")} <span className="text-default">{order.phone}</span></p>}
          {order.notes && <p className="text-subtle">{t("orders_notes")} <span className="text-default">{order.notes}</span></p>}
        </div>
      </div>
      <div className="px-3 pb-3 sm:px-4"><OrderItems items={order.items} /></div>
    </article>
  );
}




