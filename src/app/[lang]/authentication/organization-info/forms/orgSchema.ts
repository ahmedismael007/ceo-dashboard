import { z } from "zod";

export function getOrgSchema(dict: any) {
    return z.object({
        name: z.record(
            z.string(),
            z.string().min(1, { message: dict.validation.required })
        ),
        commercial_number: z.string().min(1, { message: dict.validation.required }),
        tax_number: z.string().min(1, { message: dict.validation.required }),
    });
}

export type OrgFormValues = z.infer<ReturnType<typeof getOrgSchema>>;
