import { z } from "zod";

export function getServiceSchema(dict: any, lang: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    slug: z
      .string()
      .min(1, dict?.validation?.required)
      .max(255, dict.validation.string_255),
    price: z.string().min(0, dict?.validation?.required),
    status: z.enum(["active", "inactive"]).default("active"),
    description: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    service_category_id: z.coerce.number(dict?.validation?.required),
  });
}

export type ServiceFromsValues = z.infer<ReturnType<typeof getServiceSchema>>;
