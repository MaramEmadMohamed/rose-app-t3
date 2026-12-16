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

// The backend sends latitude and longitude as text, like "30.0444".
type ApiAddress = Omit<Address, "latitude" | "longitude"> & {
  latitude: string | number | null;
  longitude: string | number | null;
};

// The list is not paginated, so the backend sends it as payload.addresses,
// not payload.data like the paginated lists.
export type AddressesResponse = {
  payload: {
    addresses: ApiAddress[];
  };
};

function toCoordinate(value: string | number | null) {
  if (value === null || value === "") return null;

  const coordinate = Number(value);
  return Number.isFinite(coordinate) ? coordinate : null;
}

// The map only takes numbers, so the text coordinates become numbers here.
export function toAddress(address: ApiAddress): Address {
  return {
    ...address,
    latitude: toCoordinate(address.latitude),
    longitude: toCoordinate(address.longitude),
  };
}

// The same path on both sides: the browser calls our route at /api/addresses,
// and the route calls the backend at /api/addresses.
export const ADDRESSES_PATH = "/api/addresses";

export function getAddressPath(id: string) {
  return `${ADDRESSES_PATH}/${encodeURIComponent(id)}`;
}
