import { z } from "zod";

export function getQuoteSchema(dict: any, lang: string) {
    return z.object({
        name: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        status: z.string().min(1, dict?.validation?.required),
        customer_id: z.coerce.number().min(1, dict?.validation?.required),
        currency: z.string().min(1, dict?.validation?.required),

    });
}

export type QuoteFormValues = z.infer<ReturnType<typeof getQuoteSchema>>;
