import { OrdersList } from "@/feature/orders/components/orders-list";

export default async function OrdersPage() {

  return (
    <>
    <h3 className="text-black font-bold text-5xl mb-6 mt-15.5">Orders</h3>
    <OrdersList/> 
    </>
    
  );
}
