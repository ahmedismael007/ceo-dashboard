"use client"
import React, { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    getEmailVerificationSchema,
    EmailVerificationValues,
} from "../forms/emailVerificationSchema"
import EmailVerificationForm from "../forms/EmailVerificationForm"
import useSubmit from "@/hooks/useSubmit"
import { store, useIndex } from "@/lib/api/apiService"
import { AxiosError } from "axios"
import SnackbarAlert from "@/components/Snackbar"
import api from "@/lib/api/api"
import { useRouter } from "next/navigation"

const EmailVerification = ({ dict, lang }: { dict: any, lang: any }) => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<EmailVerificationValues>({
        resolver: zodResolver(getEmailVerificationSchema(dict)),
        defaultValues: { otp: "" },
    })

    const [counter, setCounter] = useState(30)
    const [canResend, setCanResend] = useState(false)

    const [snackbar, setSnackbar] = useState<{
        message: string;
        severity: "success" | "error" | "warning" | "info";
    } | null>(null);

    const router = useRouter();


    useEffect(() => {
        if (counter <= 0) {
            setCanResend(true)
            return
        }
        const timer = setInterval(() => setCounter((c) => c - 1), 1000)
        return () => clearInterval(timer)
    }, [counter])

    const onSubmit = handleSubmit((data) => {


        store('users/email-confirmation', data).then((res: any) => {
            router.push(`/${lang}/authentication/organization-info`)
        }).catch((err: AxiosError<any>) => {
            setSnackbar({
                message: err.response?.data?.message || "Something went wrong 😢"
                , severity: "error"
            })
        })
    })

    const handleResend = async () => {
        try {
            const res: any = await api.get('users/send-confirmation-email')
            setCounter(30)
            setCanResend(false)




        } catch (err: any) {
            setSnackbar({
                message: "Something went wrong 😢"
                , severity: "error"
            })
        }

    }
    return (
        <div>
            <EmailVerificationForm
                dict={dict}
                control={control}
                errors={errors}
                onSubmit={onSubmit}
                loading={isSubmitting}
                counter={counter}
                canResend={canResend}
                onResend={handleResend}
            />

            {snackbar && <SnackbarAlert message={snackbar.message} severity={snackbar.severity} />}
        </div>
    )
}

export default EmailVerification