import { requestApi } from "./api-client";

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
  phone?: string;
  isPrimary?: boolean;
  latitude?: number;
  longitude?: number;
};

export type UpdateAddressVariables = {
  id: string;
  input: Partial<AddressInput>;
};

// TODO: confirm the payload shape with a real account. The API docs say
// list endpoints return { data, metadata } inside the payload.
type AddressesResponse = {
  payload: {
    data: Address[];
  };
};

type AddressResponse = {
  payload: Address;
};

const ADDRESSES_PATH = "/api/addresses";

export async function getAddresses() {
  const response = await requestApi<AddressesResponse>(ADDRESSES_PATH);
  return response.payload.data;
}

export async function createAddress(input: AddressInput) {
  const response = await requestApi<AddressResponse>(ADDRESSES_PATH, {
    method: "POST",
    body: JSON.stringify(input),
  });
  return response.payload;
}

export async function updateAddress({ id, input }: UpdateAddressVariables) {
  const response = await requestApi<AddressResponse>(
    `${ADDRESSES_PATH}/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify(input),
    },
  );
  return response.payload;
}

export async function deleteAddressById(id: string) {
  await requestApi<unknown>(`${ADDRESSES_PATH}/${id}`, { method: "DELETE" });
}
