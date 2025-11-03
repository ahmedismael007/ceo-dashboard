import { z } from "zod";

export function getQuoteSchema(dict: any, lang: string) {
    return z.object({
        quote_number: z.string().min(1, dict?.validation?.required),
        customer_id: z.coerce.number<number>().min(1),
        line_items: z
            .array(
                z.object({
                    description: z.string().min(1, dict?.validation?.required),
                    quantity: z.coerce.number<number>().min(1, dict?.validation?.required),
                    price: z.coerce.number<number>().min(0),
                    discount_percent: z.coerce.number<number>().min(0),
                    tax_rate_id: z.coerce.number<number>(),
                    const_center_id: z.coerce.number<number>(),
                    item_id: z.coerce.number<number>(),
                })
            )
            .min(1, dict?.validation?.required),
        currency: z.string().min(1, dict?.validation?.required),
        exchange_rate: z.coerce.number<number>().min(1, dict?.validation?.required),
        date: z.string().min(1, dict?.validation?.required),
        due_date: z.string().min(1, dict?.validation?.required),
        purchase_order: z.string().min(1, dict?.validation?.required),
        reference: z.string().min(1, dict?.validation?.required),
        project_id: z.coerce.number<number>().min(1, dict?.validation?.required),
        warehouse_id: z.coerce.number<number>().min(1, dict?.validation?.required),
        notes: z.string().optional(),
    });
}

export type QuoteFormValues = z.infer<ReturnType<typeof getQuoteSchema>>;
