import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { OrderProductUI } from "@/services/orders/types/order-ui";

interface OrderItemProps {
  item: OrderProductUI;
}

export function OrderItem({ item }: OrderItemProps) {
  // Translation
  const t = useTranslations();
  const locale = useLocale();

  return (
    <article className="flex min-w-0 gap-2 rounded-sm border border-default bg-plain p-2">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-sm bg-soft sm:size-14">
        <Image src={item.image} alt={item.name} fill sizes="(min-width: 640px) 56px, 48px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-1">
        <div className="min-w-0">
          <h3 className="truncate text-xs font-semibold text-primary">{item.name}</h3>
          {item.rating !== null && <p className="text-xs text-subtle" aria-label={`${item.rating} / 5`}>★ <span className="text-warning">{item.rating}</span></p>}
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-subtle">(×{item.quantity})</span>
          <p className="font-medium text-default">{item.price.toLocaleString(locale)} <span className="text-subtle">{t("orders_currency")}</span></p>
        </div>
      </div>
    </article>
  );
}



