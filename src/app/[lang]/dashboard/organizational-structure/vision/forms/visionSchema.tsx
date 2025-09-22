import { z } from "zod";

export function getVisionSchema(dict: any, lang: string) {

    return z.object({
        description: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
    });
}

export type VisionFormValues = z.infer<ReturnType<typeof getVisionSchema>>;
