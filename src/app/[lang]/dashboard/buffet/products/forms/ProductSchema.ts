import { z } from "zod";
export function GetProductSchema(dict: any, lang: string) {
  return z.object({
    buffet_category_id: z.coerce.number(),
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang]: z.string().min(1, dict?.validation?.required),
    }),
    description: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang]: z.string().min(1, dict?.validation?.required),
    }),
    price: z.string().min(0),
    from: z
      .string()
      .regex(
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        dict?.validation?.Invalid_from_time_start
      ),
    to: z
      .string()
      .regex(
        /^([01]\d|2[0-3]):([0-5]\d)$/,
        dict?.validation?.Invalid_to_time_end
      ),
    // is_active: z.union([z.boolean(), z.enum(["0", "1"])]),
    is_active: z.enum(["0", "1"]).default("1"),
    type: z.enum(["employee", "vip"]).default("employee"),
    image: z.any().optional(),
    image_url: z.string().nullable().optional(),
    media_url: z.string().nullable().optional(),
  });
}

export type addProduct = z.infer<ReturnType<typeof GetProductSchema>>;
