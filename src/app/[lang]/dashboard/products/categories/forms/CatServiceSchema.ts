import { z } from "zod";
export function getCatServiceSchema(dict: any, lang: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
    description: z.object({
      en: z.string().min(1, dict?.validation?.required),
      ar: z.string().min(1, dict?.validation?.required),
    }),
  });
}

export type CatServiceFromsValues = z.infer<
  ReturnType<typeof getCatServiceSchema>
>;
