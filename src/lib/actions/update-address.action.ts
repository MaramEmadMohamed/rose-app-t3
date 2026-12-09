"use server";

import {
  getAddressPath,
  type UpdateAddressVariables,
} from "@/lib/api/addresses";
import { sendWithToken } from "@/lib/api/server-api-with-token";
import { addressIdSchema, addressSchema } from "@/lib/schemas/address-schema";
import type { ActionResult } from "@/types/action-result";

export async function updateAddressAction({
  id,
  input,
}: UpdateAddressVariables): Promise<ActionResult> {
  // Checked again on the server, like in addAddressAction.
  const validation = addressSchema.safeParse(input);

  if (!validation.success || !addressIdSchema.safeParse(id).success) {
    return { success: false, message: "Invalid address" };
  }

  return sendWithToken(getAddressPath(id), "PATCH", validation.data);
}
