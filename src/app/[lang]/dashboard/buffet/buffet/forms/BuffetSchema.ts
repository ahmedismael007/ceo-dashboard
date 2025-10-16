import { z } from "zod";
export function getBuffetSchema(dict: any, lang: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang]: z.string().min(1, dict?.validation?.required),
    }),
    branch_id: z
      .union([z.string(), z.number()])
      .transform((val) => (val === "" ? null : Number(val)))
      .nullable()
      .optional(),
  });
}

export type BuffetFormValues = z.infer<ReturnType<typeof getBuffetSchema>>;
