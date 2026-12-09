// Only the product fields the wishlist shows.
export type WishlistProduct = {
  id: string;
  title: string;
  price: string;
  discountType: "PERCENT" | "FIXED" | null;
  discountValue: string | null;
  rating: number;
  ratings: number;
  stock: number;
  cover: string | null;
  categoryId: string;
};

export type WishlistItem = {
  id: string;
  product: WishlistProduct;
};

// If a product is deleted from the store, its item can come back without it.
type WishlistResponseItem = {
  id: string;
  product: WishlistProduct | null;
};

// The backend sends the list as payload.wishlistItems, not payload.data like
// the paginated lists. Swagger doesn't say, so this was checked with a real account.
export type WishlistResponse = {
  payload: {
    wishlistItems: WishlistResponseItem[];
  };
};

// The same path on both sides: the browser calls our route at /api/wishlist,
// and the route calls the backend at /api/wishlist.
export const WISHLIST_PATH = "/api/wishlist";

export function getWishlistItemPath(itemId: string) {
  return `${WISHLIST_PATH}/${encodeURIComponent(itemId)}`;
}

// Drops the items whose product was deleted, so no component has to check.
export function toWishlistItems(response: WishlistResponse): WishlistItem[] {
  return response.payload.wishlistItems.filter((item): item is WishlistItem =>
    Boolean(item.product),
  );
}

// TODO: PR #7 has the same helper in lib/api/products.ts. Use that one once
// PR #7 is merged.
export function getFinalPrice({
  price,
  discountType,
  discountValue,
}: WishlistProduct) {
  const originalPrice = Number(price);
  const discount = Number(discountValue ?? 0);

  if (discountType === "PERCENT") return originalPrice * (1 - discount / 100);
  if (discountType === "FIXED") return Math.max(originalPrice - discount, 0);
  return originalPrice;
}
