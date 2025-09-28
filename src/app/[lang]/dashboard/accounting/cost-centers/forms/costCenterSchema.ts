import { z } from "zod";

export function getCostCenterSchema(dict: any, lang: string) {
    return z.object({
        name: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
    });
}

export type CostCenterFormValues = z.infer<ReturnType<typeof getCostCenterSchema>>;
