"use server";

import { postToApi } from "@/lib/api/server-api";
import { registerSchema, type RegisterValues } from "@/lib/schemas/register-schema";
import type { ActionResult } from "@/types/action-result";

export async function registerAction(
  input: RegisterValues,
): Promise<ActionResult> {
  const parsedInput = registerSchema.safeParse(input);

  if (!parsedInput.success) {
    return { success: false, message: "Invalid registration data" };
  }

  return postToApi("/api/auth/register", parsedInput.data);
}
