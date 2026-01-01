import { z } from "zod";
export function getManualJournalSchema(dict: any) {
  return z.object({
    date: z.coerce
      .date(dict?.validation?.required)
      .nonoptional(dict?.validation?.required),
    reference: z.string(),
    notes: z.string(),

    journal_line_items: z.array(
      z.object({
        account_id: z
          .union([z.coerce.number<number>(), z.string()])
          .nonoptional(dict?.validation?.required),
        description: z.string().nonempty(dict?.validation?.required),
        currency: z.string().min(1, dict?.validation?.required),
        exchange_rate: z.coerce
          .number<number>()
          .min(0, dict?.validation?.required),
        debit: z.coerce.number<number>().min(0, dict?.validation?.required),
        credit: z.coerce.number<number>().min(0, dict?.validation?.required),
        debit_dc: z.coerce.number<number>().min(0, dict?.validation?.required),
        credit_dc: z.coerce.number<number>().min(0, dict?.validation?.required),

        tax_rate_id: z.any(),
        customer_id: z.any(),
        project_id: z.any(),
        branch_id: z.any(),
        cost_center_id: z.any(),
      })
    ),
  });
}

export type ManualJournalFormValues = z.infer<
  ReturnType<typeof getManualJournalSchema>
>;
