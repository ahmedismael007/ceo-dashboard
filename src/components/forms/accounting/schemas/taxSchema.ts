import { z } from "zod";

export function getTaxSchema(dict: any, lang?: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang as string]: z.string().min(1, dict?.validation?.required),
    }),
    tax_type: z.string().nonempty(dict?.validation?.required),
    tax_rate: z.coerce
      .number<number>()
      .nonnegative(dict?.validation?.positive)
      .nonoptional(dict?.validation?.required),
    description: z.string().nullable().optional(),
  });
}

export type TaxFormValues = z.infer<ReturnType<typeof getTaxSchema>>;
