
import Image from "next/image";

import type { OrderProductUI } from "../types/order-ui";

interface OrderItemProps {
  item: OrderProductUI;
}

export function OrderItem({ item }: OrderItemProps) {
  return (
    <article className="flex min-w-0 gap-3 rounded-md bg-muted/30 p-2">
      <div className="relative size-16 shrink-0 overflow-hidden rounded-md bg-muted">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="64px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-xs font-medium text-foreground">
            {item.name}
          </h3>

          <p className="mt-1 text-xs text-muted-foreground">
            <span className="text-amber-500">★</span>{" "}
            Rating: {item.rating}/5{" "}
            <span className="text-primary">
              ({item.ratingCount} ratings)
            </span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-muted-foreground">
            (x{item.quantity})
          </span>

          <p className="font-medium text-foreground">
            {item.price.toLocaleString()}{" "}
            <span className="text-muted-foreground">EGP</span>
          </p>
        </div>
      </div>

    </article>
  );
}
