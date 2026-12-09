"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useAddToWishlist } from "@/hooks/use-add-to-wishlist";
import { useRemoveFromWishlist } from "@/hooks/use-remove-from-wishlist";
import { useWishlist } from "@/hooks/use-wishlist";
import { useRouter } from "@/i18n/navigation";
import { isUnauthorizedError } from "@/lib/api/api-client";
import { cn } from "@/lib/utils";

type WishlistButtonProps = {
  productId: string;
};

// The heart on top of a product photo. The product card and the product page
// put it on their photos.
export function WishlistButton({ productId }: WishlistButtonProps) {
  // Translation
  const t = useTranslations("Wishlist");

  // Navigation
  const router = useRouter();

  // Query
  const { data: items, error, isPending: isLoadingList } = useWishlist();

  // Mutation
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();

  // Variables
  const savedItem = items?.find((item) => item.product.id === productId);
  const label = savedItem ? t("remove") : t("add");
  // Until the list loads, the heart can't tell if the product is saved or if
  // the user is a guest, so a click then could add the product twice.
  const isBusy =
    isLoadingList || addToWishlist.isPending || removeFromWishlist.isPending;

  // Functions
  function showLoginPrompt() {
    toast.info(t("loginRequired"), {
      action: { label: t("login"), onClick: () => router.push("/login") },
    });
  }

  function toggleWishlist() {
    // The wishlist route answers 401 to guests, so they get the login prompt.
    if (isUnauthorizedError(error)) {
      showLoginPrompt();
      return;
    }

    if (savedItem) removeFromWishlist.mutate(savedItem.id);
    else addToWishlist.mutate(productId);
  }

  return (
    <Button
      type="button"
      onClick={toggleWishlist}
      disabled={isBusy}
      aria-label={label}
      aria-pressed={Boolean(savedItem)}
      className={cn(
        "group h-7.5 min-w-7.5 gap-1.5 rounded-full px-1.5 text-xs leading-none",
        savedItem
          ? "bg-inverse text-inverse hover:bg-inverse"
          : "bg-plain text-primary-saturated hover:bg-plain",
      )}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-4.5", savedItem && "fill-current")}
      />
      <span
        aria-hidden="true"
        className="hidden group-hover:inline group-focus-visible:inline"
      >
        {label}
      </span>
    </Button>
  );
}
