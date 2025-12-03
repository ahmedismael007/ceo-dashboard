import { z } from "zod";

export function getTenantSchema(dict: any, lang?: string) {
  return z.object({
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang as string]: z.string().min(1, dict?.validation?.required),
    }),
  });
}

export type TenantFormValues = z.infer<ReturnType<typeof getTenantSchema>>;
