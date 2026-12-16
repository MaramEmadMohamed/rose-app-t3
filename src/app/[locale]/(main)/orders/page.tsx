import { getTranslations } from "next-intl/server";
import { getOrders } from "@/services/orders/get-orders";
import { OrdersList } from "@/components/orders/orders-list";
import { mapOrdersToUI } from "@/services/orders/utils/map-order";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  // Translation
  const t = await getTranslations();
  // Query
  const result = await getOrders();
  // Variables
  const orders = mapOrdersToUI(result.data);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 mt-4 text-3xl font-bold text-default sm:text-4xl">{t("orders_title")}</h1>
      <OrdersList orders={orders} />
    </main>
  );
}

