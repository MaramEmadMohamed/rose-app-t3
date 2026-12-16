"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { OrderProductUI } from "@/services/orders/types/order-ui";
import { OrderItem } from "./order-item";

const COLLAPSED_ITEM_COUNT = 2;

interface OrderItemsProps {
  items: OrderProductUI[];
}

export function OrderItems({ items }: OrderItemsProps) {
  // Translation
  const t = useTranslations();
  // State
  const [showAllItems, setShowAllItems] = useState(false);
  // Variables
  const visibleItems = showAllItems ? items : items.slice(0, COLLAPSED_ITEM_COUNT);
  const hasMoreItems = items.length > COLLAPSED_ITEM_COUNT;

  if (items.length === 0) {
    return <p className="rounded-md bg-subtle px-3 py-4 text-sm font-medium text-default">{t("orders_no_products")}</p>;
  }

  return (
    <div className="rounded-md bg-subtle p-2">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {visibleItems.map((item) => <OrderItem key={item.id} item={item} />)}
      </div>
      {hasMoreItems && (
        <button type="button" onClick={() => setShowAllItems((isExpanded) => !isExpanded)} className="mx-auto mt-2 flex items-center justify-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          {showAllItems ? t("orders_show_less") : t("orders_show_all")}
          {showAllItems ? <ChevronUp aria-hidden="true" className="size-4" /> : <ChevronDown aria-hidden="true" className="size-4" />}
        </button>
      )}
    </div>
  );
}

