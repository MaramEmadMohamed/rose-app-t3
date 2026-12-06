import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { WISHLIST_QUERY_KEY } from "@/hooks/use-wishlist";
import { removeFromWishlistAction } from "@/lib/actions/remove-from-wishlist.action";

export function useRemoveFromWishlist() {
  // Translation
  const t = useTranslations("Wishlist");

  // Context
  const queryClient = useQueryClient();

  // Mutation
  return useMutation({
    mutationFn: async (itemId: string) => {
      const result = await removeFromWishlistAction(itemId);

      // The action returns failures as data, so throw here to reach onError.
      if (!result.success) throw new Error(result.message);
      return result;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY }),
    onError: () => toast.error(t("actionError")),
  });
}
