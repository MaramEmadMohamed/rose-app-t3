import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { addressKeys } from "@/hooks/use-addresses";
import { updateAddressAction } from "@/lib/actions/update-address.action";
import type { UpdateAddressVariables } from "@/lib/api/addresses";

export function useUpdateAddress() {
  // Translation
  const t = useTranslations("Addresses");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async (variables: UpdateAddressVariables) => {
      const result = await updateAddressAction(variables);

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: addressKeys.all });
      toast.success(t("updateSuccess"));
    },
    onError: () => toast.error(t("actionError")),
  });
}
