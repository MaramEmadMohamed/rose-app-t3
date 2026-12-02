import { SERVER_API_URL } from "@/lib/constants/server-api";

import { getAccessToken } from "../lib/get-access-token";
import type { Address } from "../types";

export async function getAddresses(): Promise<Address[]> {
  const token = await getAccessToken();
  if (!token) throw new Error("Not authenticated");

  const response = await fetch(`${SERVER_API_URL}/api/addresses`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to load addresses (${response.status})`);
  }

  const json = await response.json();
  const payload = json?.payload;
  const list = Array.isArray(payload) ? payload : payload?.addresses;

  return Array.isArray(list) ? (list as Address[]) : [];
}