"use client"

import React, { useRef } from "react"
import { Box, Typography, TextField, Button, Stack } from "@mui/material"
import {
    Control,
    Controller,
    FieldErrors,
} from "react-hook-form"
import { EmailVerificationValues } from "./emailVerificationSchema"

type Props = {
    dict: any
    control: Control<EmailVerificationValues>
    errors: FieldErrors<EmailVerificationValues>
    onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
    loading?: boolean
    counter: number
    canResend: boolean
    onResend: () => void
}

const EmailVerificationForm = ({
    dict,
    control,
    errors,
    onSubmit,
    loading,
    counter,
    canResend,
    onResend,
}: Props) => {
    const inputsRef = useRef<Array<HTMLInputElement | null>>([])

    return (
        <Box
            component="form"
            onSubmit={onSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 3, width: "100%" }}
        >
            <Typography variant="h6" textAlign="center">
                {dict?.messages?.email_verification || "We’ve sent you a verification email"}
            </Typography>

            {/* OTP Input (6 digits) */}
            <Controller
                name="otp"
                control={control}
                render={({ field }) => (
                    <Stack direction="row" spacing={1} justifyContent="center">
                        {Array.from({ length: 6 }).map((_, idx) => (
                            <TextField
                                key={idx}
                                inputRef={(el) => (inputsRef.current[idx] = el)}
                                value={field.value[idx] || ""}
                                onChange={(e) => {
                                    const val = e.target.value.slice(-1)
                                    const otpArr = field.value.split("")
                                    otpArr[idx] = val
                                    const newOtp = otpArr.join("")
                                    field.onChange(newOtp)

                                    if (val && idx < 5) {
                                        inputsRef.current[idx + 1]?.focus()
                                    }
                                }}
                                onPaste={(e) => {
                                    e.preventDefault()
                                    const pasteData = e.clipboardData.getData("Text").trim()
                                    if (/^\d{6}$/.test(pasteData)) {
                                        field.onChange(pasteData)
                                        pasteData.split("").forEach((d, i) => {
                                            if (inputsRef.current[i]) {
                                                inputsRef.current[i]!.value = d
                                            }
                                        })
                                        inputsRef.current[5]?.focus()
                                    }
                                }}
                                inputProps={{
                                    maxLength: 1,
                                    style: { textAlign: "center", fontSize: "1.5rem" },
                                    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
                                        if (e.key === "Backspace" && !field.value[idx] && idx > 0) {
                                            inputsRef.current[idx - 1]?.focus()
                                        }
                                    },
                                }}
                                sx={{ width: 56 }}
                            />
                        ))}
                    </Stack>
                )}
            />

            {errors.otp && (
                <Typography color="error" textAlign="center" variant="body2">
                    {errors.otp.message}
                </Typography>
            )}

            <div className="flex justify-center text-nowrap">
                <div className="flex gap-5">
                    <Button type="submit" variant="contained" disabled={loading}>
                        {dict?.buttons?.verify || "Verify"}
                    </Button>

                    <Button
                        onClick={onResend}
                        disabled={!canResend}
                        variant="outlined"
                    >
                        {canResend
                            ? dict?.buttons?.resend || "Resend"
                            : `${dict?.buttons?.resend_in || "Resend in"} ${counter} ${dict.buttons.second}`}
                    </Button>
                </div></div>
        </Box>
    )
}

export default EmailVerificationForm
