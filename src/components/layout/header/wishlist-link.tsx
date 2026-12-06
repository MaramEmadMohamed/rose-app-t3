"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";

import { useWishlist } from "@/hooks/use-wishlist";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { HeaderBadge } from "./header-badge";

type WishlistLinkProps = {
  className: string;
};

// The heart in the header, with the number of saved products. For a guest
// the wishlist read fails with 401, so the number simply stays hidden.
export function WishlistLink({ className }: WishlistLinkProps) {
  // Translation
  const t = useTranslations("Header");

  // Query
  const { data: items } = useWishlist();

  // Variables
  const count = items?.length ?? 0;

  return (
    <Link
      href="/wishlist"
      aria-label={count > 0 ? t("wishlistWithCount", { count }) : t("wishlist")}
      className={cn(className, "relative")}
    >
      <Heart aria-hidden="true" className="size-5" />
      <HeaderBadge count={count} />
    </Link>
  );
}
