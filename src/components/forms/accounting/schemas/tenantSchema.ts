import { z } from "zod";

export function getTenantSchema(dict: any, lang?: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang as string]: z.string().min(1, dict?.validation?.required),
    }),
    phone: z.string(),
    email: z.union([z.email(dict.validation.email), z.null()]).optional(),
    commercial_number: z.string().min(1, dict?.validation?.required),
    tax_number: z.string(),
    is_vat_registered: z.coerce.boolean<boolean>(),
    fiscal_year_end: z.any().optional(),
    currency: z.string(),
    building_number: z.string(),
    street: z.string(),
    district: z.string(),
    city: z.string(),
    postal_code: z.string(),
    country: z.string(),
    logo: z.string(),
  });
}

export type TenantFormValues = z.infer<ReturnType<typeof getTenantSchema>>;
