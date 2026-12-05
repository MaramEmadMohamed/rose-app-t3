import { useEffect } from "react";

import { useRouter } from "@/i18n/navigation";
import { useCheckout } from "@/features/checkout/checkout-context";
// Step 2 needs the address picked in step 1. After a refresh or a direct
// visit the draft is empty, so send the user back to step 1.
export function useRequireAddress() {
  const router = useRouter();
  const { addressId } = useCheckout();

  useEffect(() => {
    if (!addressId) router.replace("/checkout");
  }, [addressId, router]);

  return addressId;
}
