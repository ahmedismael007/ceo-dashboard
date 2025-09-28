import { z } from "zod";

export function getTaxSchema(dict: any, lang: string) {
    return z.object({
        name: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        tax_type: z.string().nonempty(dict?.validation?.required),
        tax_rate: z.number().nonnegative().nonoptional(dict?.validation?.required),
        description: z.string().nullable().optional()
    });
}

export type TaxFormValues = z.infer<ReturnType<typeof getTaxSchema>>;
