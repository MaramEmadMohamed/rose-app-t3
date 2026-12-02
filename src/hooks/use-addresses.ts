import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import {
  createAddress,
  deleteAddressById,
  getAddresses,
  updateAddress,
} from "@/lib/api/addresses";
import { isAuthenticated } from "@/lib/auth/access-token";

type AddressSuccessKey = "addSuccess" | "updateSuccess" | "deleteSuccess";

export const addressKeys = {
  all: ["addresses"] as const,
  list: () => [...addressKeys.all, "list"] as const,
};

export function useAddresses() {
  return useQuery({
    queryKey: addressKeys.list(),
    queryFn: getAddresses,
    enabled: isAuthenticated(),
  });
}

// Every address change refreshes the list and shows the same kind of toast,
// so the three mutations share this setup.
function useAddressMutation<TVariables>(
  mutationFn: (variables: TVariables) => Promise<unknown>,
  successKey: AddressSuccessKey,
) {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const queryClient = useQueryClient();

  // Mutation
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
