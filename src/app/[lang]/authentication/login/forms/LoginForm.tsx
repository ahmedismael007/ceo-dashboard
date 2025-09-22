"use client"

import React from "react"
import { getLoginSchema, LoginFormValues } from "./loginSchema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TextField, Button, Box } from "@mui/material"
import useSubmit from "@/hooks/useSubmit"
import { useRouter } from "next/navigation"
import SnackbarAlert from "@/components/Snackbar"
import { AxiosError } from "axios"

const LoginForm = ({ dict, lang }: { dict: any, lang: string }) => {
    const router = useRouter();

    const [snackbar, setSnackbar] = React.useState<{
        message: string;
        severity: "success" | "error" | "warning" | "info";
    } | null>(null);


    const { register, handleSubmit, formState: { errors, isLoading } } = useForm<LoginFormValues>({
        resolver: zodResolver(getLoginSchema(dict)),
    })

    const { submit, loading, error } = useSubmit({
        resource: 'login', onSuccess: (res: any) => {
            if (res?.token) {
                document.cookie = `auth_token=${res.token}; path=/; max-age=${60 * 60 * 24 * 7}; secure; samesite=strict`;
                localStorage.setItem('tenant_id', res.tenant_id);
                router.push(`/${lang}/dashboard`)
            }

        }, onError: (error: AxiosError<any>) => {
            setSnackbar({
                message: error.response?.data?.message || "Something went wrong 😢"
                , severity: "error"
            })
        }
    });

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(submit)}
            sx={{ display: "flex", flexDirection: "column", gap: 2, width: '100%' }}
        >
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

            <Button variant="contained" type="submit" fullWidth loading={loading}>
                {dict.buttons.login}
            </Button>

            {snackbar && <SnackbarAlert message={snackbar.message} severity={snackbar.severity} />}

        </Box>
    )
}

export default LoginForm
