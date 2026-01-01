"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, TextField, Button, FormControl } from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { useSubmit } from "@/hooks/useSubmit";
import React from "react";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/common/Snackbar";
import { getWareHousesSchema, WareHousesFormValues } from "./WarehousesSchema";
import { FormProps } from "@/types/globals";

export default function WarehousesForm({
  dict,
  lang,
  defaultValues,
}: FormProps<WareHousesFormValues>) {
  const params = useParams();

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const { submit } = useSubmit({
    resource: "accounting/warehouses",
    mode: defaultValues ? "update" : "create",
    id: params.id as string,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.message || "تم الحفظ بنجاح ✅",
        severity: "success",
      });
    },
    onError: (error: AxiosError<any>) => {
      setSnackbar({
        message: error.response?.data?.message || "حدث خطأ أثناء الحفظ 😢",
        severity: "error",
      });
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<WareHousesFormValues>({
    resolver: zodResolver(getWareHousesSchema(dict, lang)),
    defaultValues,
  });

  React.useEffect(() => {
    if (defaultValues) {
      reset({ ...defaultValues });
    }
  }, [defaultValues, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Name */}
      <FormControl error={!!errors.name?.[lang]}>
        <Controller
          control={control}
          name={`name.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الاسم"
              helperText={errors.name?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      {/* English Name */}

      {/* Phone */}
      <FormControl error={!!errors.phone}>
        <Controller
          control={control}
          name="phone"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="رقم الهاتف"
              helperText={errors.phone?.message}
            />
          )}
        />
      </FormControl>

      {/* Email */}
      <FormControl error={!!errors.email}>
        <Controller
          control={control}
          name="email"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="البريد الإلكتروني"
              helperText={errors.email?.message}
            />
          )}
        />
      </FormControl>

      {/* Building Number */}
      <FormControl error={!!errors.building_number}>
        <Controller
          control={control}
          name="building_number"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="رقم المبنى"
              helperText={errors.building_number?.message}
            />
          )}
        />
      </FormControl>

      {/* Street */}
      <FormControl error={!!errors.street}>
        <Controller
          control={control}
          name="street"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الشارع"
              helperText={errors.street?.message}
            />
          )}
        />
      </FormControl>

      {/* District */}
      <FormControl error={!!errors.district}>
        <Controller
          control={control}
          name="district"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الحي"
              helperText={errors.district?.message}
            />
          )}
        />
      </FormControl>

      {/* City */}
      <FormControl error={!!errors.city}>
        <Controller
          control={control}
          name="city"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="المدينة"
              helperText={errors.city?.message}
            />
          )}
        />
      </FormControl>

      {/* Postal Code */}
      <FormControl error={!!errors.postal_code}>
        <Controller
          control={control}
          name="postal_code"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الرمز البريدي"
              helperText={errors.postal_code?.message}
            />
          )}
        />
      </FormControl>

      {/* Submit Button */}
      <Box className="md:col-span-2" display="flex" justifyContent="end">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={<SaveAsIcon />}
        >
          حفظ البيانات
        </Button>
      </Box>

      {snackbar && (
        <SnackbarAlert
          message={snackbar.message}
          severity={snackbar.severity}
        />
      )}
    </Box>
  );
}
