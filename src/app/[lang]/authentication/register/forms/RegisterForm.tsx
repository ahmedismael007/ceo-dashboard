"use client"

import React, { useState } from "react"
import { getRegisterSchema, RegisterFormValues } from "./registerSchema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TextField, Button, Box } from "@mui/material"
import useSubmit from "@/hooks/useSubmit"
import { AxiosError } from "axios"
import SnackbarAlert from "@/components/Snackbar"
import { useRouter } from "next/navigation"

const RegisterForm = ({ dict, lang }: { dict: any, lang: string }) => {
    const router = useRouter();

    const [snackbar, setSnackbar] = useState<{
        message: string;
        severity: "success" | "error" | "warning" | "info";
    } | null>(null);

    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
        resolver: zodResolver(getRegisterSchema(dict)),
    })

    const { submit, loading } = useSubmit({
        resource: 'register',
        onSuccess: (res: any) => {
            if (res?.token) {
                document.cookie = `auth_token=${res.token}; path=/; max-age=${60 * 60 * 24 * 7}; secure; samesite=strict`;
                router.push(`/${lang}/authentication/email-verification`)
            }
        },
        onError: (error: AxiosError<any>) => {
            setSnackbar({
                message: error.response?.data?.message || "Something went wrong 😢"
                , severity: "error"
            })
        }
        ,
    })

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(submit)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full"
        >
            <TextField
                label={dict.attributes.username}
                placeholder="Username"
                {...register("username")}
                error={!!errors.username}
                helperText={errors.username?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.first_name}
                placeholder="First Name"
                {...register("first_name")}
                error={!!errors.first_name}
                helperText={errors.first_name?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.last_name}
                placeholder="Last Name"
                {...register("last_name")}
                error={!!errors.last_name}
                helperText={errors.last_name?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.phone}
                placeholder="Phone"
                {...register("phone")}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.email}
                placeholder="Email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.password}
                placeholder="Password"
                type="password"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
                fullWidth
            />

            <TextField
                label={dict.attributes.password_confirm}
                placeholder="Confirm Password"
                type="password"
                {...register("password_confirm")}
                error={!!errors.password_confirm}
                helperText={errors.password_confirm?.message}
                fullWidth
            />
            <div>

                <Button variant="contained" type="submit" fullWidth disabled={loading} loading={loading} sx={{ 'padding': '15px 0px' }}>
                    {dict.buttons.register}
                </Button></div>

            {snackbar && <SnackbarAlert message={snackbar.message} severity={snackbar.severity} />}

        </Box>
    )
}

export default RegisterForm
