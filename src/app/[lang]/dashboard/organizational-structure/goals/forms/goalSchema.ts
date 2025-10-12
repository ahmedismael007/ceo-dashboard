import { z } from "zod";

export function getGoalSchema(dict: any, lang: string) {

    return z.object({
        title: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        description: z.object({
            en: z.string().min(1, dict?.validation?.required),
            [lang]: z.string().min(1, dict?.validation?.required),
        }),
        image: z.any().optional(), // Image file will be handled separately
    });
}

export type GoalFormValues = z.infer<ReturnType<typeof getGoalSchema>>;
