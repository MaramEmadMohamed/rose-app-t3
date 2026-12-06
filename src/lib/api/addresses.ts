export type Address = {
  id: string;
  userId: string;
  title: string;
  isPrimary: boolean;
  city: string;
  street: string;
  phone: string | null;
  latitude: number | null;
  longitude: number | null;
  createdAt: string;
  updatedAt: string;
};

export type AddressInput = {
  title: string;
  city: string;
  street: string;
  phone: string;
  latitude: number;
  longitude: number;
  isPrimary?: boolean;
};

export type UpdateAddressVariables = {
  id: string;
  input: AddressInput;
};

export type AddressesResponse = {
  payload: {
    data: Address[];
  };
};

// The same path on both sides: the browser calls our route at /api/addresses,
// and the route calls the backend at /api/addresses.
export const ADDRESSES_PATH = "/api/addresses";

export function getAddressPath(id: string) {
  return `${ADDRESSES_PATH}/${encodeURIComponent(id)}`;
}
