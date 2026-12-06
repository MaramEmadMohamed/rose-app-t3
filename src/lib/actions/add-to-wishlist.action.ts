"use server";

import { sendWithToken } from "@/lib/api/server-api-with-token";
import { WISHLIST_PATH } from "@/lib/api/wishlist";
import type { ActionResult } from "@/types/action-result";

export async function addToWishlistAction(
  productId: string,
): Promise<ActionResult> {
  return sendWithToken(WISHLIST_PATH, "POST", { productId });
}
