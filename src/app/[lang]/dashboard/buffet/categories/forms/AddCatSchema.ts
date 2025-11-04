import { z } from "zod";
export function getCatSchema(dict: any, lang: string) {
  return z.object({
    title: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    description: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    buffet_id: z.coerce.number(dict?.validation?.required),
    icon: z.any().optional(),
  });
}

export type addCatSchema = z.infer<ReturnType<typeof getCatSchema>>;
