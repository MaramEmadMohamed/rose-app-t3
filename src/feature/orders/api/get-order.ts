
import "server-only";

import { cookies } from "next/headers";

import type { OrdersResponse } from "../types/order-api";

const API_URL = process.env.API_URL;

export async function getOrders() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication token not found");
  }

  if (!API_URL) {
    throw new Error("API URL is not configured");
  }

  const response = await fetch(`${API_URL}/api/orders`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch orders: ${response.status}`);
  }

  const result: OrdersResponse = await response.json();

  if (!result.status) {
    throw new Error("Failed to retrieve orders");
  }

  return result.payload;
}
