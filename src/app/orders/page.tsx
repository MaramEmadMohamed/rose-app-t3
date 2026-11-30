import { getOrders } from "@/feature/orders/api/get-order";
import { OrdersList } from "@/feature/orders/components/orders-list";



export default async function OrdersPage() {
  const { data, metadata } = await getOrders(); 

  return (
    // <main className="container mx-auto space-y-6 px-4 py-10">
    //   <div>
    //     <h1 className="text-2xl font-semibold text-foreground">
    //       My Orders
    //     </h1>

    //     <p className="mt-2 text-muted-foreground">
    //       View and track your orders.
    //     </p>
    //   </div>

    //   {data.length === 0 ? (
    //     <div className="rounded-xl border border-border bg-card p-8 text-center">
    //       <p className="text-muted-foreground">
    //         You haven't placed any orders yet.
    //       </p>
    //     </div>
    //   ) : (
    //     <p className="text-muted-foreground">
    //       You have {metadata.total} orders.
    //     </p>
    //   )}
    // </main>
    <OrdersList/>
  );
}
