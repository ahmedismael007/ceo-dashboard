import { z } from "zod";

export function getAccountSchema(dict: any, lang?: string) {
  return z.object({
    parent_id: z.number().nullable(),
    name: z.object({
      en: z.string().min(1, dict?.validation?.required),
      [lang as string]: z.string().min(1, dict?.validation?.required),
    }),
    activity: z.string().nonempty(dict.validation.required),
    is_payment_enabled: z.coerce.boolean<boolean>(),
    show_in_expense_claims: z.coerce.boolean<boolean>(),
    is_bank: z.coerce.boolean<boolean>(),
  });
}

export type AccountFormValues = z.infer<ReturnType<typeof getAccountSchema>>;
