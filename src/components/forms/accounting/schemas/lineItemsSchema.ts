import { z } from "zod";

export function getLineItemsSchema(dict: any) {
  return z
    .array(
      z.object({
        description: z.string().nonempty(dict?.validation?.required),
        quantity: z.coerce
          .number<number>()
          .nonoptional(dict?.validation?.required),
        price: z.coerce
          .number<number>()
          .nonoptional(dict?.validation?.required),
        discount_percent: z.coerce.number<number>().min(0),
        tax_rate_id: z.coerce.number<number>(),
        const_center_id: z.coerce.number<number>(),
        item_id: z.coerce.number<number>(),
      })
    )
    .min(1, dict?.validation?.required);
}

export type LineItemsSchemaValues = z.infer<
  ReturnType<typeof getLineItemsSchema>
>;
