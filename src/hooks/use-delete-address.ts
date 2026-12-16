import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addressKeys } from "@/hooks/use-addresses";
import { deleteAddressAction } from "@/lib/actions/delete-address.action";

export function useDeleteAddress() {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async (addressId: string) => {
      const result = await deleteAddressAction(addressId);

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
      toast.success(t("deleteSuccess"));
    },
    onError: () => toast.error(t("actionError")),
  });
}
