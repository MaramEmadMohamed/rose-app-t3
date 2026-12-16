import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addressKeys } from "@/hooks/use-addresses";
import { addAddressAction } from "@/lib/actions/add-address.action";
import type { AddressInput } from "@/lib/api/addresses";

export function useAddAddress() {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async (input: AddressInput) => {
      const result = await addAddressAction(input);

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
      toast.success(t("addSuccess"));
    },
    onError: () => toast.error(t("actionError")),
  });
}
