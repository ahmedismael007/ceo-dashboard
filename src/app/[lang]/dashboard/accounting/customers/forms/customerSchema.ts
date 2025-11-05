import { z } from "zod";

export function getCustomerSchema(dict: any, lang: string) {
    return z.object({
        name: z.string().nonempty(''),
        phone: z.string(),
        email: z.email(dict.validation.email),
        country: z.string(),
        is_vat_registered: z.coerce.boolean<boolean>(),
        tax_number: z.string(),
        building_number: z.string(),
        street: z.string(),
        district: z.string(),
        city: z.string(),
        postal_code: z.string(),
    });
}

export type CustomerFormValues = z.infer<ReturnType<typeof getCustomerSchema>>;
