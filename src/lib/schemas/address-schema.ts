// The core library, not react-phone-number-input: the server actions use this
// schema too, and the React package can't load on the server.
import { isValidPhoneNumber } from "libphonenumber-js";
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
  latitude: z.number(),
  longitude: z.number(),
});

export type AddressValues = z.infer<typeof addressSchema>;

// What the add action accepts: the form fields, plus isPrimary, which the
// form works out from the saved addresses.
export const addressInputSchema = addressSchema.extend({
  isPrimary: z.boolean().optional(),
});
