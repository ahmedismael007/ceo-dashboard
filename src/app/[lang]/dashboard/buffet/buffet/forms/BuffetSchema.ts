import { z } from "zod";

export function getBuffetSchema(dict: any, lang: string) {
  return z.object({
    buffet_category_id: z.coerce.number().min(1),
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang]: z.string().min(1, dict?.validation?.required),
    }),
    description: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang]: z.string().min(1, dict?.validation?.required),
    }),
    from: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:mm)"),

    to: z
      .string()
      .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format (HH:mm)"),

    is_active: z.enum([dict.buffet.buffet_active, dict.buffet.buffet_inActive]),

    type: z.enum([dict.buffet.buffet_employee, "vip"]),
    price: z.number().min(1, dict?.validation?.required),
  });
}

export type BuffetFormValues = z.infer<ReturnType<typeof getBuffetSchema>>;
