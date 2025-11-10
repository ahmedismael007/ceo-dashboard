"use client";
import React from "react";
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
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/Snackbar";
import { useSubmit } from "@/hooks/useSubmit";
import { useIndex, show } from "@/lib/api/apiService"; // ✅ import show
import { FormProps } from "@/types/globals";
import { getCatServiceSchema, CatServiceFromsValues } from "./CatServiceSchema";

export default function CatServiceForm({
  dict,
  lang,
  defaultValues,
}: FormProps<CatServiceFromsValues>) {
  const params = useParams();
  const serviceId = params?.id as string | undefined;

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const [loading, setLoading] = React.useState(false);

  const { submit } = useSubmit({
    resource: "/service-categories",
    mode: serviceId ? "update" : "create",

    id: serviceId,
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

  const schema = getCatServiceSchema(dict, lang);

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CatServiceFromsValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });
  React.useEffect(() => {
    const fetchBuffet = async () => {
      if (!serviceId) return;
      setLoading(true);
      try {
        const { data } = await show<CatServiceFromsValues>(
          "service-categories",
          serviceId
        );
        reset({ ...data });
      } catch (err) {
        console.error(err);
        setSnackbar({
          message: "فشل تحميل بيانات البوفيه 😢",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBuffet();
  }, [serviceId, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Name */}
      <FormControl error={!!errors.name?.ar}>
        <Controller
          control={control}
          name="name.ar"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.category_arabic}
              helperText={errors.name?.ar?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* English Name */}
      <FormControl error={!!errors.name?.en}>
        <Controller
          control={control}
          name="name.en"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.category_english}
              helperText={errors.name?.en?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.name?.ar}>
        <Controller
          control={control}
          name="description.ar"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item}
              helperText={errors.description?.ar?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* english Description */}
      <FormControl error={!!errors.name?.en}>
        <Controller
          control={control}
          name="description.en"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.category_desc_en}
              helperText={errors.description?.en?.message as string | undefined}
              disabled={loading}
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
          disabled={isSubmitting || loading}
          startIcon={<SaveAsIcon />}
        >
          {dict.buttons?.save}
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
