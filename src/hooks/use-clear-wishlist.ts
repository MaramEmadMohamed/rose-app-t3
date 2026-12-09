import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { WISHLIST_QUERY_KEY } from "@/hooks/use-wishlist";
import { clearWishlistAction } from "@/lib/actions/clear-wishlist.action";

export function useClearWishlist() {
  // Translation
  const t = useTranslations("Wishlist");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async () => {
      const result = await clearWishlistAction();

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY }),
    onError: () => toast.error(t("actionError")),
  });
}
