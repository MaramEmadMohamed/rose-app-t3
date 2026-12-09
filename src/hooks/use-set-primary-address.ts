import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addressKeys } from "@/hooks/use-addresses";
import { setPrimaryAddressAction } from "@/lib/actions/set-primary-address.action";
import type { Address } from "@/lib/api/addresses";

export function useSetPrimaryAddress() {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async (address: Address) => {
      const result = await setPrimaryAddressAction(address.id);

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: (_result, address) => {
      // The toast names the street: two addresses can share a title and a
      // city, and then the header text looks the same after the change.
      toast.success(t("selectSuccess", { street: address.street }));

      // Returned, so the dialog closes only after the header has the new address.
      return queryClient.invalidateQueries({ queryKey: addressKeys.all });
    },
    onError: () => toast.error(t("actionError")),
  });
}
