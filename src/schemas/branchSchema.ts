import { z } from "zod";
export function getBranchSchema(dict: any, lang?: string) {
  return z.object({
    name: z
      .object({
        en: z.string().optional(),
        [lang as string]: z.string().nonempty(dict?.validation?.required),
      })
      .nonoptional(),
    phone: z.string().max(20).optional(),
    commercial_number: z.string().max(50).optional(),
    building_number: z.string().optional(),
    street: z.string().optional(),
    district: z.string().optional(),
    city: z.string().optional(),
    postal_code: z.string().optional(),
  });
}

export type BranchFormValues = z.infer<ReturnType<typeof getBranchSchema>>;
