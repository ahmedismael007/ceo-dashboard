"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  TextField,
  Button,
  FormControl,
  FormHelperText,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { useSubmit } from "@/hooks/useSubmit";
import React from "react";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/Snackbar";
import { FormProps } from "@/types/globals";
import { addCatSchema, getCatSchema } from "./AddCatSchema";
export default function CatForms({
  dict,
  lang,
  defaultValues,
}: FormProps<addCatSchema>) {
  const params = useParams();

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const { submit } = useSubmit({
    resource: "buffet/categories",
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
  } = useForm<addCatSchema>({
    resolver: zodResolver(getCatSchema(dict, lang)),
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
      <FormControl error={!!errors.title?.[lang]}>
        <Controller
          control={control}
          name={`title.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_arabic}
              helperText={errors.title?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      {/* English Name */}
      <FormControl error={!!errors.title?.[lang]}>
        <Controller
          control={control}
          name={`title.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_english}
              helperText={errors.title?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.description?.[lang]}>
        <Controller
          control={control}
          name={`description.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_des_ar}
              helperText={errors.description?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      {/* English Description */}
      <FormControl error={!!errors.description?.[lang]}>
        <Controller
          control={control}
          name={`description.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_des_en}
              helperText={errors.description?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      <FormControl error={!!errors.buffet_id}>
        <InputLabel shrink>{dict.attributes.tax_type}</InputLabel>
        <Controller
          control={control}
          name="buffet_id"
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
              {/* {buffet_id.map((t: any) => (
                <MenuItem key={t.value} value={t.value}>
                  {t.label}
                </MenuItem>
              ))} */}
            </Select>
          )}
        />
        <FormHelperText>{errors.buffet_id?.message}</FormHelperText>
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
