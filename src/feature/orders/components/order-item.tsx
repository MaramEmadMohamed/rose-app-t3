import Image from "next/image";

import type { OrderProductUI } from "../types/order-ui";

interface OrderItemProps {
  item: OrderProductUI;
}

export function OrderItem({ item }: OrderItemProps) {
  return (
    <article className="flex min-w-0 gap-2 rounded-sm border border-[#ededed] bg-white p-2">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-sm bg-[#f1ece7] sm:size-14">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(min-width: 640px) 56px, 48px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1">
        <div className="min-w-0">
          <h3 className="truncate text-[10px] font-semibold text-[#762c2c]">
            {item.name}
          </h3>
          <p className="mt-0.5 text-[9px] text-[#555]">
            <span className="text-amber-500">★</span> Rating: {item.rating}/5{" "}
            <span className="text-blue-600">({item.ratingCount} ratings)</span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 text-[9px]">
          <span className="text-[#777]">(x{item.quantity})</span>
          <p className="font-medium text-[#333]">
            {item.price.toLocaleString()} <span className="text-[#777]">EGP</span>
          </p>
        </div>
      </div>
    </article>
  );
}
