import "server-only";

import { fetchWithToken } from "@/lib/api/server-api-with-token";
import {
  toWishlistItems,
  WISHLIST_PATH,
  type WishlistItem,
  type WishlistResponse,
} from "@/lib/api/wishlist";

export async function getWishlist(): Promise<WishlistItem[]> {
  const response = await fetchWithToken(WISHLIST_PATH);

  if (!response?.ok) throw new Error("Failed to load the wishlist");

  const body: WishlistResponse = await response.json();
  return toWishlistItems(body);
}
