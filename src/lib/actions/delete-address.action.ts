"use server";

import { getAddressPath } from "@/lib/api/addresses";
import { sendWithToken } from "@/lib/api/server-api-with-token";
import type { ActionResult } from "@/types/action-result";

export async function deleteAddressAction(id: string): Promise<ActionResult> {
  return sendWithToken(getAddressPath(id), "DELETE");
}
