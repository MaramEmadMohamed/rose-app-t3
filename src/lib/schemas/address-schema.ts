import { isValidPhoneNumber } from "react-phone-number-input";
import { z } from "zod";

// Messages are translation keys from the "Addresses" namespace.
export const addressSchema = z.object({
  title: z.string().trim().min(1, "titleRequired"),
  city: z.string().trim().min(1, "cityRequired"),
  street: z.string().trim().min(1, "streetRequired"),
  phone: z
    .string()
    .trim()
    .min(1, "phoneRequired")
    .refine((phone) => isValidPhoneNumber(phone), "phoneInvalid"),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type AddressValues = z.infer<typeof addressSchema>;
