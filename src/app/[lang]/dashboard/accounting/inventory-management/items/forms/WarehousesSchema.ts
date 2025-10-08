import { z } from "zod";

export function getWareHousesSchema(dict: any, lang: string) {

    return z.object({
        name: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        phone: z.string(),
        email: z.email(dict?.validation?.email),
        building_number: z.string(),
        street: z.string(),
        district: z.string(),
        city: z.string(),
        postal_code: z.string(),
    });
}

export type WareHousesFormValues = z.infer<ReturnType<typeof getWareHousesSchema>>;
