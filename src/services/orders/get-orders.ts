import "server-only";
import type { OrdersResponse } from "./types/order-api";

const ORDERS_ENDPOINT = "/api/orders";

export async function getOrders(accessToken?: string): Promise<OrdersResponse["payload"]> {
  const apiUrl = process.env.API_URL;
  if (!apiUrl) throw new Error("API URL is not configured");
  if (!accessToken) {
    throw new Error("The shared NextAuth server token helper is not available in this branch");
  }

  const response = await fetch(new URL(ORDERS_ENDPOINT, apiUrl), {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });

  if (!response.ok) throw new Error(`Failed to fetch orders: ${response.status}`);

  const result: OrdersResponse = await response.json();
  if (!result.status) throw new Error("Failed to retrieve orders");

  return result.payload;
}
