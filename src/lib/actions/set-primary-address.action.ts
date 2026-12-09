"use server";

import { getAddressPath } from "@/lib/api/addresses";
import { sendWithToken } from "@/lib/api/server-api-with-token";
import { addressIdSchema } from "@/lib/schemas/address-schema";
import type { ActionResult } from "@/types/action-result";

// Orders go to the primary address, so picking an address in the header
// makes it the primary one.
export async function setPrimaryAddressAction(
  id: string,
): Promise<ActionResult> {
  if (!addressIdSchema.safeParse(id).success) {
    return { success: false, message: "Invalid address" };
  }

  return sendWithToken(getAddressPath(id), "PATCH", { isPrimary: true });
}
