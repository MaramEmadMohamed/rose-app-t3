import { useQuery } from "@tanstack/react-query";

import { ApiError } from "@/lib/api/api-client";
import {
  ADDRESSES_PATH,
  type Address,
  type AddressesResponse,
  toAddress,
} from "@/lib/api/addresses";

const ADDRESSES_STALE_TIME = 60_000;

export const addressKeys = {
  all: ["addresses"] as const,
  list: () => [...addressKeys.all, "list"] as const,
};

// A relative URL, so this calls our own route (app/api/addresses), not the
// backend. The route adds the login token on the server.
async function fetchAddresses(): Promise<Address[]> {
  const response = await fetch(ADDRESSES_PATH);

  if (!response.ok) {
    throw new ApiError("Failed to load addresses", response.status);
  }

  const body: AddressesResponse = await response.json();
  return body.payload.addresses.map(toAddress);
}

// A page that already read the list on the server can pass it in as
// initialData, so the list shows without a second request.
export function useAddresses(initialData?: Address[]) {
  return useQuery({
    queryKey: addressKeys.list(),
    queryFn: fetchAddresses,
    initialData,
    staleTime: ADDRESSES_STALE_TIME,
  });
}
