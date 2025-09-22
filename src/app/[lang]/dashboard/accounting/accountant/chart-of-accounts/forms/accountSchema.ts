import { z } from "zod";

export function getAccountSchema(dict: any, lang: string) {

    return z.object({
        parent_id: z.string().nonempty(dict.validation.required),
        name: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        activity: z.string().nonempty(dict.validation.required),
        is_payment_enabled: z.boolean(),
        show_in_expense_claims: z.boolean(),
        is_bank: z.boolean().nullable(),
    });
}

export type AccountFormValues = z.infer<ReturnType<typeof getAccountSchema>>;
