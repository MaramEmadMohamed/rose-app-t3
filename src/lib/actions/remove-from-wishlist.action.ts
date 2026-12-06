"use server";

import { sendWithToken } from "@/lib/api/server-api-with-token";
import { getWishlistItemPath } from "@/lib/api/wishlist";
import type { ActionResult } from "@/types/action-result";

export async function removeFromWishlistAction(
  itemId: string,
): Promise<ActionResult> {
  return sendWithToken(getWishlistItemPath(itemId), "DELETE");
}
