"use client";

import type { Address } from "../types";

export type AddAddressDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: (address: Address) => void;
};

// TODO: استبدليه بالـ Dialog الحقيقي بتاع زميلك بنفس الـ props.
export function AddAddressDialog(_props: AddAddressDialogProps) {
  return null;
}