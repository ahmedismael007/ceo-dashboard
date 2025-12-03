import { z } from "zod";

export function getCustomerSchema(dict: any, lang?: string) {
  return z.object({
    name: z.string().nonempty(dict.validation.required),
    phone: z.string(),
    email: z.union([
      z.email(dict.validation.email),
      z.null(),
      z.string().length(0),
    ]),
    is_vat_registered: z.coerce.number<number>(),
    tax_number: z.string(),
    building_number: z.string(),
    street: z.string(),
    district: z.string(),
    city: z.string(),
    postal_code: z.string(),
    country: z.string(),
  });
}

export type CustomerFormValues = z.infer<ReturnType<typeof getCustomerSchema>>;
