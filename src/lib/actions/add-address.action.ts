"use server";

import { ADDRESSES_PATH, type AddressInput } from "@/lib/api/addresses";
import { sendWithToken } from "@/lib/api/server-api-with-token";
import { addressInputSchema } from "@/lib/schemas/address-schema";
import type { ActionResult } from "@/types/action-result";

export async function addAddressAction(
  input: AddressInput,
): Promise<ActionResult> {
  // The form already checked the fields, but anyone can call an action
  // directly, so the server checks them again.
  const validation = addressInputSchema.safeParse(input);

  if (!validation.success) {
    return { success: false, message: "Invalid address" };
  }

  return sendWithToken(ADDRESSES_PATH, "POST", validation.data);
}
