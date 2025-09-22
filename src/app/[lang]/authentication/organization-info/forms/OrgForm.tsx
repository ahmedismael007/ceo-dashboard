"use client"

import React from "react"
import { getOrgSchema, OrgFormValues } from "./orgSchema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { TextField, Button, Box } from "@mui/material"
import useSubmit from "@/hooks/useSubmit"
import { useRouter } from "next/navigation"
import SnackbarAlert from "@/components/Snackbar"
import { AxiosError } from "axios"

const OrgForm = ({ dict, lang }: { dict: any, lang: string }) => {
    const router = useRouter();

    const [snackbar, setSnackbar] = React.useState<{
        message: string;
        severity: "success" | "error" | "warning" | "info";
    } | null>(null);

    const { register, handleSubmit, formState: { errors, isLoading } } = useForm<OrgFormValues>({
        resolver: zodResolver(getOrgSchema(dict)),
    })

    const { submit, loading, error } = useSubmit({
        resource: 'tenants', onSuccess: (res: any) => {
            localStorage.setItem('tenant_id', res.tenant_id);

            router.push(`/${lang}/dashboard`)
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
            {lang == "ar" && (
                <TextField
                    label={`${dict.attributes.org_name} (اللغة العربية)`}
                    {...register(`name.${lang}` as const)}
                    error={!!errors.name?.[lang]}
                    helperText={errors.name?.[lang]?.message}
                    fullWidth
                />
            )}

            <TextField
                label={`${dict.attributes.org_name} (EN)`}
                {...register("name.en")}
                error={!!errors.name?.en}
                helperText={errors.name?.en?.message}
                fullWidth
            />

            {lang !== "en" && lang !== "ar" && (
                <TextField
                    label={`${dict.attributes.org_name} (${lang.toUpperCase()})`}
                    {...register(`name.${lang}` as const)}
                    error={!!errors.name?.[lang]}
                    helperText={errors.name?.[lang]?.message}
                    fullWidth
                />
            )}


            <TextField
                label={dict.attributes.commercial_number}
                {...register("commercial_number")}
                error={!!errors.commercial_number}
                helperText={errors.commercial_number?.message}
                fullWidth
            />
            <TextField
                label={dict.attributes.tax_number}
                {...register("tax_number")}
                error={!!errors.tax_number}
                helperText={errors.tax_number?.message}
                fullWidth
            />



            <Button variant="contained" type="submit" fullWidth loading={loading}>
                {dict.buttons.create_org}
            </Button>

            {snackbar && <SnackbarAlert message={snackbar.message} severity={snackbar.severity} />}

        </Box>
    )
}

export default OrgForm
