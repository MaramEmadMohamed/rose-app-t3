import { ShoppingCart, Star, Trash2 } from "lucide-react";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { useRemoveFromWishlist } from "@/hooks/use-remove-from-wishlist";
import { Link } from "@/i18n/navigation";
import {
  getFinalPrice,
  type WishlistItem as WishlistItemData,
} from "@/lib/api/wishlist";
import { FOCUS_RING_CLASS_NAME } from "@/lib/styles/focus-ring";
import { cn } from "@/lib/utils";

const ACTION_CLASS_NAME =
  "flex h-11 items-center justify-center gap-2.5 rounded-lg px-6 text-base leading-none font-medium";

const IMAGE_CLASS_NAME = "rounded-base h-35 w-29.25 shrink-0";
const PRICE_OPTIONS = { maximumFractionDigits: 2 };
const RATING_OPTIONS = { maximumFractionDigits: 1 };

type WishlistItemProps = {
  item: WishlistItemData;
};

export function WishlistItem({ item }: WishlistItemProps) {
  // Translation
  const t = useTranslations("Wishlist");
  const format = useFormatter();

  // Mutation
  const removeFromWishlist = useRemoveFromWishlist();

  // Variables
  const { product } = item;
  const isInStock = product.stock > 0;
  const originalPrice = Number(product.price);
  const finalPrice = getFinalPrice(product);
  const hasDiscount = finalPrice < originalPrice;

  return (
    <li className="border-subtle flex flex-wrap gap-4 border-b pb-5 sm:flex-nowrap">
      {/* Swagger allows a product with no cover, so a gray box keeps its place. */}
      {product.cover ? (
        <Image
          src={product.cover}
          alt=""
          width={117}
          height={140}
          className={cn(
            IMAGE_CLASS_NAME,
            "object-cover",
            !isInStock && "opacity-25",
          )}
        />
      ) : (
        <span aria-hidden="true" className={cn(IMAGE_CLASS_NAME, "bg-muted")} />
      )}

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <p
            className={cn(
              "text-sm leading-none font-semibold",
              isInStock ? "text-success" : "text-danger",
            )}
          >
            {isInStock ? t("inStock") : t("outOfStock")}
          </p>
          <h2 className="text-plain text-xl leading-none font-semibold">
            {product.title}
          </h2>
          <p className="flex items-center gap-1.5 py-0.5 text-sm leading-none">
            {/* Fixed text color: the yellow badge needs dark text in both
                themes, and no theme token stays dark in dark mode. */}
            <span className="rounded-base bg-warning flex items-center gap-1.5 px-1.5 py-1 font-medium text-zinc-800">
              <Star aria-hidden="true" className="size-4 fill-current" />
              {t("rating", {
                rating: format.number(product.rating, RATING_OPTIONS),
              })}
            </span>
            <span className="text-info">
              {t("ratingsCount", { count: product.ratings })}
            </span>
          </p>
        </div>

        <p className="text-plain flex flex-wrap items-baseline gap-2 leading-none">
          <span>
            <span className="text-2xl font-bold">
              {format.number(finalPrice, PRICE_OPTIONS)}
            </span>{" "}
            <span className="text-sm">{t("currency")}</span>
          </span>
          {hasDiscount && (
            <del className="text-muted text-lg font-medium">
              {format.number(originalPrice, PRICE_OPTIONS)}{" "}
              <span className="text-sm">{t("currency")}</span>
            </del>
          )}
        </p>
      </div>

      <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:flex-col sm:items-end">
        <Button
          type="button"
          onClick={() => removeFromWishlist.mutate(item.id)}
          disabled={removeFromWishlist.isPending}
          aria-label={t("removeItem", { title: product.title })}
          className="bg-danger-fade text-danger hover:bg-danger-faint h-12 w-13"
        >
          <Trash2 aria-hidden="true" className="size-5" />
        </Button>

        {isInStock ? (
          // Disabled until the cart ticket's add-to-cart hook is merged;
          // then this button calls that hook.
          <Button
            type="button"
            disabled
            className={cn(ACTION_CLASS_NAME, "bg-primary text-inverse")}
          >
            <ShoppingCart aria-hidden="true" className="size-5" />
            {t("addToCart")}
          </Button>
        ) : (
          <Link
            href={{
              pathname: "/products",
              query: { categoryId: product.categoryId },
            }}
            className={cn(
              ACTION_CLASS_NAME,
              "bg-primary-fade text-primary transition-opacity hover:opacity-90",
              FOCUS_RING_CLASS_NAME,
            )}
          >
            {t("exploreSimilar")}
          </Link>
        )}
      </div>
    </li>
  );
}
