import { z } from "zod";

export function getRegisterSchema(dict: any) {
    return z
        .object({
            username: z.string().nonempty(dict?.validation?.required),
            first_name: z.string().nonempty(dict?.validation?.required),
            last_name: z.string().nonempty(dict?.validation?.required),
            phone: z.string().nonempty(dict?.validation?.required),
            email: z.string().email(dict?.validation?.email),
            password: z.string().min(8, dict?.validation?.minlength_8),
            password_confirm: z.string().nonempty(dict?.validation?.required),
        })
        .refine((data) => data.password === data.password_confirm, {
            path: ["password_confirm"],
            message: dict?.validation?.password_match || "Passwords must match",
        });
}

export type RegisterFormValues = z.infer<ReturnType<typeof getRegisterSchema>>;
