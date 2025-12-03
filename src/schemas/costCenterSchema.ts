import { z } from "zod";
export function getCostCenterSchema(dict: any, lang?: string) {
  return z.object({
    name: z
      .object({
        en: z.string().nonempty(dict?.validation?.required),
        [lang as string]: z.string().nonempty(dict?.validation?.required),
      })
      .nonoptional(),
  });
}

export type CostCenterFormValues = z.infer<
  ReturnType<typeof getCostCenterSchema>
>;
