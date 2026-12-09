"use server";

import { z } from "zod";

import { sendWithToken } from "@/lib/api/server-api-with-token";
import { WISHLIST_PATH } from "@/lib/api/wishlist";
import type { ActionResult } from "@/types/action-result";

export async function addToWishlistAction(
  productId: string,
): Promise<ActionResult> {
  // Anyone can call an action directly, so the id is checked here too.
  if (!z.uuid().safeParse(productId).success) {
    return { success: false, message: "Invalid product" };
  }

  return sendWithToken(WISHLIST_PATH, "POST", { productId });
}
