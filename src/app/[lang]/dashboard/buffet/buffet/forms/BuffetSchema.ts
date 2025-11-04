import { z } from "zod";
export function getBuffetSchema(dict: any, lang: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    branch_id: z.coerce.number(dict?.validation?.required),
  });
}

export type BuffetFormValues = z.infer<ReturnType<typeof getBuffetSchema>>;
