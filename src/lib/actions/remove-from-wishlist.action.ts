"use server";

import { z } from "zod";

import { sendWithToken } from "@/lib/api/server-api-with-token";
import { getWishlistItemPath } from "@/lib/api/wishlist";
import type { ActionResult } from "@/types/action-result";

export async function removeFromWishlistAction(
  itemId: string,
): Promise<ActionResult> {
  // Anyone can call an action directly, so the id is checked here too.
  if (!z.uuid().safeParse(itemId).success) {
    return { success: false, message: "Invalid wishlist item" };
  }

  return sendWithToken(getWishlistItemPath(itemId), "DELETE");
}
