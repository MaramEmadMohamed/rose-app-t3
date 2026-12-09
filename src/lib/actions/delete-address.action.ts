"use server";

import { getAddressPath } from "@/lib/api/addresses";
import { sendWithToken } from "@/lib/api/server-api-with-token";
import { addressIdSchema } from "@/lib/schemas/address-schema";
import type { ActionResult } from "@/types/action-result";

export async function deleteAddressAction(id: string): Promise<ActionResult> {
  if (!addressIdSchema.safeParse(id).success) {
    return { success: false, message: "Invalid address" };
  }

  return sendWithToken(getAddressPath(id), "DELETE");
}
