import { z } from "zod";
import { getLineItemsSchema } from "@/schemas/lineItemsSchema";
export function getQuoteSchema(dict: any) {
  return z.object({
    quote_number: z.string().nonoptional(dict?.validation?.required),
    customer_id: z.coerce.number<number>().min(1, dict?.validation?.required),
    currency: z.string().min(1, dict?.validation?.required),
    exchange_rate: z.coerce.number<number>().min(0, dict?.validation?.required),
    date: z.any().nonoptional(dict?.validation?.required),
    due_date: z.string().nonoptional(dict?.validation?.required),
    purchase_order: z.string(),
    reference: z.string(),
    project_id: z.coerce.number<number>(),
    warehouse_id: z.coerce.number<number>(),
    tax_amount_type: z.string(),
    line_items: getLineItemsSchema(dict),
    discount: z
      .object({
        amount: z.coerce.number().min(0, dict.validation.required),
        account_id: z.coerce.number().min(1, dict.validation.required),
        tax_rate_id: z.coerce.number().optional(),
        cost_center_id: z.coerce.number().optional(),
      })
      .optional(),

    notes: z.string(),
  });
}

export type QuoteFormValues = z.infer<ReturnType<typeof getQuoteSchema>>;
