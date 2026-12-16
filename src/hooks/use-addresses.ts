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

type UseAddressesOptions = {
  // false skips the request, like for a guest who would only get a 401.
  enabled?: boolean;
};

export function useAddresses({ enabled }: UseAddressesOptions = {}) {
  return useQuery({
    queryKey: addressKeys.list(),
    queryFn: fetchAddresses,
    staleTime: ADDRESSES_STALE_TIME,
    enabled,
  });
}
