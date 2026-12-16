import { useTranslations } from "next-intl";
import type { OrderUI } from "@/services/orders/types/order-ui";
import { OrderCard } from "./order-card";

interface OrdersListProps {
  orders: OrderUI[];
}

export function OrdersList({ orders }: OrdersListProps) {
  // Translation
  const t = useTranslations();

  if (orders.length === 0) {
    return <div className="rounded-xl border border-default bg-plain p-8 text-center"><p className="text-subtle">{t("orders_empty")}</p></div>;
  }

  return <div className="space-y-6">{orders.map((order) => <OrderCard key={order.id} order={order} />)}</div>;
}

