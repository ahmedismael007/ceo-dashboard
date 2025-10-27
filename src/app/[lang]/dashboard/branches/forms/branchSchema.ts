import { z } from "zod";

export const getBranchSchema = (dict: any, lang: string) => {
  return z.object({
    name: z.object({
      [lang]: z.string().min(1, dict.validation?.name_required || "Name is required"),
      en: z.string().min(1, dict.validation?.name_en_required || "English name is required"),
    }),
    code: z.string().min(1, dict.validation?.code_required || "Branch code is required"),
    city: z.string().min(1, dict.validation?.city_required || "City is required"),
    street: z.string().optional(),
    district: z.string().optional(),
    building_number: z.string().optional(),
    postal_code: z.string().optional(),
    lat: z.string().optional(),
    long: z.string().optional(),
    status: z.boolean().default(true),
  });
};

export type BranchFormValues = z.infer<ReturnType<typeof getBranchSchema>>;
