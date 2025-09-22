import { z } from "zod"

export function getEmailVerificationSchema(dict: any) {
    return z.object({
        otp: z
            .string()
            .nonempty(dict?.validation?.required || "Required")
            .length(6, dict?.validation?.otp_length || "Must be 6 digits")
            .regex(/^\d+$/, dict?.validation?.digits_only || "Digits only"),
    })
}

export type EmailVerificationValues = z.infer<
    ReturnType<typeof getEmailVerificationSchema>
>
