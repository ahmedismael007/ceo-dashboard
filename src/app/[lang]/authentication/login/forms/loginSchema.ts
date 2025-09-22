import { z } from "zod";

export function getLoginSchema(dict: any) {

    return z.object({
        email: z.email(dict?.validation?.email),
        password: z.string().min(8, dict?.validation?.minlength_8),
    });
}

export type LoginFormValues = z.infer<ReturnType<typeof getLoginSchema>>;
