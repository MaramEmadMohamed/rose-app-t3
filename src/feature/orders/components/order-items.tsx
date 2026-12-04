"use client";

import { useState } from "react";

import type { OrderProductUI } from "../types/order-ui";
import { OrderItem } from "./order-item";
import { ChevronUp, ChevronDown } from "lucide-react";
interface OrderItemsProps {
  items: OrderProductUI[];
}

export function OrderItems({ items }: OrderItemsProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 2);
  const hasMoreItems = items.length > 2;

  if (items.length === 0) {
    return (
      <p className="rounded-md bg-[#f6f6f6] px-3 py-4 text-xs font-medium text-[#333]">
        No products found in this order.
      </p>
    );
  }

  return (
    <div className="rounded-md bg-[#f6f6f6] p-2">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visibleItems.map((item) => (
          <OrderItem key={item.id} item={item} />
        ))}
      </div>

      {hasMoreItems && (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="mx-auto mt-2 flex items-center justify-center gap-1 cursor-pointer text-base  font-semibold text-[#ad252c] hover:underline"
        >
          <p>{showAll ? "Show Less" : "Show All"}   </p>     
          <span aria-hidden="true">{showAll ? <ChevronUp  className="size-6"/> : <ChevronDown  className="size-6"/>}</span> 
        </button>
      )}
    </div>
  );
}
