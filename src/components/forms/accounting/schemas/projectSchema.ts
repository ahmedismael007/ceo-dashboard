import { z } from "zod";
export function getProjectSchema(dict: any, lang?: string) {
  return z.object({
    name: z.string(dict.validation.required).min(1, dict.validation.required),
  });
}

export type ProjectFormValues = z.infer<ReturnType<typeof getProjectSchema>>;
