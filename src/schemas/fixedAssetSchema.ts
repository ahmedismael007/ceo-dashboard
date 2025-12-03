import { z } from "zod";

export function getFixedAssetSchema(dict: any) {
  return z.object({
    asset_number: z.string().nonempty(dict.validation.required),
    name: z.string().nonempty(dict.validation.required),
    purchase_date: z.any().nonoptional(dict.validation.required),
    purchase_cost: z.coerce
      .number<number>()
      .min(0, dict.validation.positive)
      .nonnegative(dict.validation.positive)
      .nonoptional(dict.validation.required),
    salvage_value: z.coerce
      .number<number>()
      .min(0, dict.validation.positive)
      .nonnegative(dict.validation.positive)
      .nonoptional(dict.validation.required),
    life_in_months: z.coerce
      .number<number>()
      .int()
      .min(1, dict.validation.required),
    depreciation_start_month: z.any().nonoptional(dict.validation.required),
    fixed_asset_account: z.coerce
      .number<number>(dict.validation.required)
      .min(1, dict.validation.required),
    depreciation_account: z.coerce
      .number<number>(dict.validation.required)
      .min(1, dict.validation.required),
    accumulated_depreciation_account: z.coerce
      .number<number>(dict.validation.required)
      .min(1, dict.validation.required),
    cost_center_id: z.any().optional(),
    project_id: z.any().optional(),
    notes: z.string(),
  });
}

export type FixedAssetFormValues = z.infer<
  ReturnType<typeof getFixedAssetSchema>
>;
