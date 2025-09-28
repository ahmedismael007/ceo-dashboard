"use client";
import React from "react";
import { TaxFormValues, getTaxSchema } from "./taxFormSchema";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { FormProps } from "@/types/globals";
import useSubmit from "@/hooks/useSubmit";
import { show } from "@/lib/api/apiService";
import { normalizeFormData } from "@/lib/utils/normalizeFormData";
import SnackbarAlert from "@/components/Snackbar";
import { taxTypeOptions } from "@/data/taxes.data";

const TaxForm = ({ dict, lang }: FormProps<TaxFormValues>) => {
  const taxTypes = taxTypeOptions;

  const params = useParams();

  const isEditMode = Boolean(params.id);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: TaxFormValues = {
    name: { ar: "", en: "" },
    tax_type: "",
    tax_rate: 0,
    description: "",
  };

  const { submit, loading } = useSubmit({
    resource: "accounting/tax-rates",
    mode: isEditMode ? "update" : "create",
    id: params.id as string,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.message || "تم الحفظ بنجاح ✅",
        severity: "success",
      });
    },
    onError: (error: AxiosError<any>) => {
      setSnackbar({
        message: error.response?.data?.message || "Something went wrong 😢",
        severity: "error",
      });
    },
  });

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<TaxFormValues>({
    resolver: zodResolver(getTaxSchema(dict, lang)),
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<TaxFormValues>(
          "accounting/tax-rates",
          params.id as string
        );

        const defaultValues = normalizeFormData(data);

        reset({
          ...emptyDefaults,
          ...defaultValues,
        });
      })();
    }
  }, [params.id, reset, isEditMode]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      <Controller
        control={control}
        name="name.ar"
        render={({ field }) => (
          <TextField
            {...field}
            label="الاسم باللغة العربية"
            helperText={errors.name?.ar?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="name.en"
        render={({ field }) => (
          <TextField
            {...field}
            label="الاسم باللغة الإنجليزية"
            helperText={errors.name?.en?.message}
          />
        )}
      />

      <FormControl error={!!errors.tax_type}>
        <InputLabel shrink>{dict.attributes.tax_type}</InputLabel>
        <Controller
          control={control}
          name="tax_type"
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ?? 0}
              displayEmpty
              label={dict.attributes.tax_type}
            >
              <MenuItem value="" disabled>
                {dict.messages.tax_type}
              </MenuItem>
              {taxTypes.map((t: any) => (
                <MenuItem key={t.value} value={t.value}>
                  {t.label}
                </MenuItem>
              ))}
            </Select>
          )}
        />
        <FormHelperText>{errors.tax_type?.message}</FormHelperText>
      </FormControl>

      <FormControl error={!!errors.tax_rate}>
        <InputLabel shrink>{dict.attributes.tax_rate}</InputLabel>
        <Controller
          control={control}
          name="tax_rate"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.tax_rate}
              helperText={errors.tax_rate?.message}
            ></TextField>
          )}
        />
        <FormHelperText>{errors.tax_type?.message}</FormHelperText>
      </FormControl>

      <FormControl error={!!errors.description}>
        <InputLabel shrink>{dict.attributes.description}</InputLabel>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.description}
              helperText={errors.description?.message}
            ></TextField>
          )}
        />
        <FormHelperText>{errors.description?.message}</FormHelperText>
      </FormControl>

      <Box className="md:col-span-2" display={"flex"} justifyContent={"end"}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={<SaveAsIcon />}
          loading={isSubmitting}
          loadingPosition="start"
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
};

export default TaxForm;
