import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import {
  type Address,
  createAddress,
  deleteAddressById,
  getAddresses,
  updateAddress,
} from "@/lib/api/addresses";
import { isAuthenticated } from "@/lib/auth/access-token";

type AddressSuccessKey = "addSuccess" | "updateSuccess" | "deleteSuccess";

const ADDRESSES_STALE_TIME = 60_000;

export const addressKeys = {
  all: ["addresses"] as const,
  list: () => [...addressKeys.all, "list"] as const,
};

export function useAddresses(initialData?: Address[]) {
  return useQuery({
    queryKey: addressKeys.list(),
    queryFn: getAddresses,
    enabled: isAuthenticated(),
    initialData,
    staleTime: ADDRESSES_STALE_TIME,
  });
}

function useAddressMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  successKey: AddressSuccessKey,
) {
  const t = useTranslations("Addresses");

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
      toast.success(t(successKey));
    },
    onError: () => toast.error(t("actionError")),
  });
}

export function useAddressActions() {
  const addAddress = useAddressMutation(createAddress, "addSuccess");
  const editAddress = useAddressMutation(updateAddress, "updateSuccess");
  const deleteAddress = useAddressMutation(deleteAddressById, "deleteSuccess");

  return { addAddress, editAddress, deleteAddress };
}
