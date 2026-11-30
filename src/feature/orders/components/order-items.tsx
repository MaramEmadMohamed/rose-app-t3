
"use client";

import { useState } from "react";

import type { OrderProductUI } from "../types/order-ui";
import { OrderItem } from "./order-item";

interface OrderItemsProps {
  items: OrderProductUI[];
}

export function OrderItems({ items }: OrderItemsProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 2);
  const hasMoreItems = items.length > 2;

  if (items.length === 0) {
    return (
      <p className="rounded-md bg-muted/30 p-4 text-sm text-muted-foreground">
        No products found in this order.
      </p>
    );
  }

  return (
    <div className="rounded-lg bg-muted/20 p-3">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visibleItems.map((item) => (
          <OrderItem key={item.id} item={item} />
        ))}
      </div>

      {hasMoreItems && (
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          className="mx-auto mt-3 flex items-center gap-1 text-xs font-medium text-primary"
        >
          {showAll ? "Show Less" : "Show All"}

          <span aria-hidden="true">
            {showAll ? "⌃" : "⌄"}
          </span>
        </button>
      )}
    </div>
  );
}
