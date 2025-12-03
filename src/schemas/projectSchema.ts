import { z } from "zod";
export function getProjectSchema(dict: any, lang?: string) {
  return z.object({
    name: z.string().nonoptional(),
  });
}

export type ProjectFormValues = z.infer<ReturnType<typeof getProjectSchema>>;
