
import { mapOrdersToUI } from "@/feature/orders/utils/map-order";
import { OrdersList } from "@/feature/orders/components/orders-list";
import { getOrders } from "@/feature/orders/api/get-order";

export default async function OrdersPage() {
  const result = await getOrders();

  const orders = mapOrdersToUI(result.data);

  return (
    <main>
      <h3 className="text-black font-bold text-5xl mb-6 mt-15.5">
        Orders
      </h3>

      <OrdersList orders={orders} />
    </main>
  );
}
