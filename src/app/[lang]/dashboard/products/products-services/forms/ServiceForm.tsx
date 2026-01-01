"use client";

import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/common/Snackbar";
import { useSubmit } from "@/hooks/useSubmit";
import { useIndex, show } from "@/lib/api/apiService";
import { FormProps } from "@/types/globals";
import { ServiceFromsValues, getServiceSchema } from "./ServiceSchema";

export default function ServiceForm({
  dict,
  lang,
  defaultValues,
}: FormProps<ServiceFromsValues>) {
  const params = useParams();
  const serviceId = params?.id as string | undefined;

  const { res: categories } = useIndex("services/service-categories");

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const [loading, setLoading] = React.useState(false);

  const { submit } = useSubmit({
    resource: "services/services",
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

  const schema = getServiceSchema(dict, lang);

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ServiceFromsValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: { ar: "", en: "" },
      description: { ar: "", en: "" },
      slug: "",
      price: "",
      status: "active",
      service_category_id: 0,
      ...defaultValues,
    },
  });

  // fetch existing service if editing
  React.useEffect(() => {
    if (!serviceId) return;
    setLoading(true);

    show<ServiceFromsValues>("services/services", serviceId)
      .then(({ data }) => {
        reset({
          name: data.name || { ar: "", en: "" },
          description: data.description || { ar: "", en: "" },
          slug: data.slug || "",
          price: data.price ?? "",
          status: data.status || "active",
          service_category_id: data.category?.id ?? 0,
        });
      })
      .catch((err) => {
        console.error(err);
        setSnackbar({
          message: "فشل تحميل بيانات الخدمة ",
          severity: "error",
        });
      })
      .finally(() => setLoading(false));
  }, [serviceId, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Name */}
      <FormControl error={!!errors.name?.ar} fullWidth>
        <Controller
          control={control}
          name="name.ar"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.service_arabic}
              helperText={errors.name?.ar?.message}
              disabled={loading}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* English Name */}
      <FormControl error={!!errors.name?.en} fullWidth>
        <Controller
          control={control}
          name="name.en"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.service_english}
              helperText={errors.name?.en?.message}
              disabled={loading}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.description?.ar} fullWidth>
        <Controller
          control={control}
          name="description.ar"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.service_desc_ar}
              helperText={errors.description?.ar?.message}
              disabled={loading}
              multiline
              rows={2}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* English Description */}
      <FormControl error={!!errors.description?.en} fullWidth>
        <Controller
          control={control}
          name="description.en"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.service_desc_en}
              helperText={errors.description?.en?.message}
              disabled={loading}
              multiline
              rows={2}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* Slug */}
      <FormControl error={!!errors.slug} fullWidth>
        <Controller
          control={control}
          name="slug"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.products.slug}
              helperText={errors.slug?.message}
              disabled={loading}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* Price */}
      <FormControl error={!!errors.price} fullWidth>
        <Controller
          control={control}
          name="price"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label={dict.products.service_price}
              helperText={errors.price?.message}
              disabled={loading}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* Category */}
      <FormControl error={!!errors.service_category_id} fullWidth>
        <InputLabel id="service_category_label">
          {dict.products.categories}
        </InputLabel>
        <Controller
          control={control}
          defaultValue={0}
          name="service_category_id"
          render={({ field }) => (
            <Select
              {...field}
              labelId="service_category_label"
              value={field.value ?? 0}
              onChange={(e) => field.onChange(Number(e.target.value))}
              disabled={loading}
            >
              {Array.isArray(categories?.data) &&
                categories.data.map((cat: any) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.name?.[lang] ?? cat.name?.en ?? "—"}
                  </MenuItem>
                ))}
            </Select>
          )}
        />
        <FormHelperText>{errors.service_category_id?.message}</FormHelperText>
      </FormControl>

      {/* Status */}
      <FormControl error={!!errors.status} fullWidth>
        <Controller
          control={control}
          name="status"
          defaultValue="active"
          render={({ field }) => (
            <Select {...field} disabled={loading}>
              <MenuItem value="active">{dict.buffet?.buffet_active}</MenuItem>
              <MenuItem value="inactive">
                {dict.buffet?.buffet_inActive}
              </MenuItem>
            </Select>
          )}
        />
        <FormHelperText>{errors.status?.message}</FormHelperText>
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
          {dict.buttons?.save ?? "حفظ البيانات"}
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
