import {
  ADDRESSES_PATH,
  type Address,
  type AddressesResponse,
} from "@/lib/api/addresses";
import { SERVER_API_URL } from "@/lib/constants/server-api";

export async function getAddresses(token: string): Promise<Address[]> {
  const response = await fetch(`${SERVER_API_URL}${ADDRESSES_PATH}`, {
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to load addresses (${response.status})`);
  }

  const json: AddressesResponse = await response.json();
  return json.payload.data;
}
