import { useQuery } from "@tanstack/react-query";

import { ApiError } from "@/lib/api/api-client";
import {
  toWishlistItems,
  WISHLIST_PATH,
  type WishlistItem,
  type WishlistResponse,
} from "@/lib/api/wishlist";

const WISHLIST_STALE_TIME = 60_000;

export const WISHLIST_QUERY_KEY = ["wishlist"];

// A relative URL, so this calls our own route (app/api/wishlist), not the
// backend. The route adds the login token on the server.
async function fetchWishlist(): Promise<WishlistItem[]> {
  const response = await fetch(WISHLIST_PATH);

  if (!response.ok) {
    throw new ApiError("Failed to load the wishlist", response.status);
  }

  const body: WishlistResponse = await response.json();
  return toWishlistItems(body);
}

// The wishlist page passes the list it read on the server, so it shows right
// away. placeholderData (not initialData) keeps that working even when the
// header badge has already started the same query.
export function useWishlist(serverItems?: WishlistItem[]) {
  return useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: fetchWishlist,
    placeholderData: serverItems,
    staleTime: WISHLIST_STALE_TIME,
  });
}
