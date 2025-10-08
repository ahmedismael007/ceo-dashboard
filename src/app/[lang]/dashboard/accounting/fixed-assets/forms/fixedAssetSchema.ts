import { z } from "zod";

export function getFixedAssetSchema(dict: any, lang: string) {
    return z.object({
        asset_number: z.string().nonempty(dict.validation.required),
        name: z.string().nonempty(dict.validation.required),
        purchase_date: z.string().nonempty(dict.validation.required),
        purchase_cost: z.coerce.number().min(0),
        salvage_value: z.coerce.number().min(0),
        life_in_months: z.coerce.number().int().min(1),
        depreciation_start_month: z.string().min(1).max(12),
        fixed_asset_account: z.coerce.number().min(0),
        depreciation_account: z.coerce.number().min(0),
        accumulated_depreciation_account: z.coerce.number().min(0),
        notes: z.string(),
        cost_center_id: z.coerce.number().nullable(),
        project_id: z.coerce.number().nullable(),
    });
}

export type FixedAssetFormValues = z.infer<ReturnType<typeof getFixedAssetSchema>>;

