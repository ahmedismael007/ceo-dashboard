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
  Typography,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import axios, { AxiosError } from "axios";
import { useParams } from "next/navigation";
import SnackbarAlert from "@/components/Snackbar";
import { useIndex, show } from "@/lib/api/apiService";
import { getCatSchema, addCatSchema } from "./AddCatSchema";

/**
 * Helper to normalize common API response shapes
 * Accepts either { data: {...} } or { data: { data: {...} } }
 */
function extract<T = any>(res: any): T | null {
  if (!res) return null;
  if (res.data !== undefined && res.data.data !== undefined)
    return res.data.data;
  if (res.data !== undefined) return res.data;
  return res;
}

interface FormProps<T> {
  dict: any;
  lang: string;
  defaultValues?: T;
  goal?: any; // existing record for edit
}

export default function CatForms({
  dict,
  lang,
  defaultValues,
  goal,
}: FormProps<addCatSchema>) {
  const params = useParams();
  const idFromParams = params?.id as string | undefined;

  // NOTE: useIndex may return { data: { data: [...] } } or { data: [...] }
  const { data: buffetResponseRaw } = useIndex("buffet");
  // normalize buffet list to an array
  const buffetList = React.useMemo(() => {
    const x = buffetResponseRaw ?? null;
    const extracted = extract(x);
    return Array.isArray(extracted)
      ? extracted
      : extracted?.data ?? extracted?.items ?? [];
  }, [buffetResponseRaw]);

  const [snackbar, setSnackbar] = React.useState<null | {
    message: string;
    severity: "success" | "error" | "warning" | "info";
  }>(null);

  const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string | null>(
    () => goal?.media_url ?? null
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);


  // react-hook-form
  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<addCatSchema>({
    resolver: zodResolver(getCatSchema(dict, lang)),
    defaultValues: {
      title: { en: "", ar: "" },
      description: { en: "", ar: "" },
      buffet_id: 0,
      icon: null,
    },
  });

  // fill form on goal or defaultValues change
  React.useEffect(() => {
    if (goal) {
      console.log("Filling form from goal:", goal);
      reset({
        title: {
          en: goal?.title?.en ?? "",
          ar: goal?.title?.ar ?? "",
        },
        description: {
          en: goal?.description?.en ?? "",
          ar: goal?.description?.ar ?? "",
        },
        buffet_id: goal?.buffet_id ?? 0,
        icon: null,
      });
      setImagePreview(goal?.media_url ?? null);
      setSelectedImage(null);
      return;
    }

    if (defaultValues) {
      console.log("Filling form from defaultValues:", defaultValues);
      reset(defaultValues as any);
      setImagePreview((defaultValues as any)?.media_url ?? null);
    }
  }, [goal, defaultValues, reset]);

  // If editing and id in params but no goal provided, fetch the entity
  React.useEffect(() => {
    const fetchIfNeeded = async () => {
      if (goal) return;
      const id = idFromParams;
      if (!id) return;
      try {
        console.log("Fetching category for id", id);
        const res = await show("buffet-categories", id);
        const data = extract(res);
        console.log("Fetched category:", data);
        if (data) {
          reset({
            title: { en: data.title?.en ?? "", ar: data.title?.ar ?? "" },
            description: {
              en: data.description?.en ?? "",
              ar: data.description?.ar ?? "",
            },
            buffet_id: data.buffet_id ?? 0,
            icon: null,
          });
          setImagePreview(data.media_url ?? null);
        }
      } catch (e) {
        console.error("Failed to fetch category by id:", e);
        setSnackbar({ message: "فشل تحميل بيانات التصنيف", severity: "error" });
      }
    };
    fetchIfNeeded();
  }, [goal, idFromParams, reset]);

  const handleRemoveImage = (onChange?: (v: any) => void) => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (onChange) onChange(null);
    else setValue("icon" as any, null);
  };

  const onSubmit = async (data: addCatSchema) => {
    try {
      console.log("Submitting form data (raw):", data);
      const formData = new FormData();
      formData.append("title[en]", data.title.en ?? "");
      formData.append("title[ar]", data.title.ar ?? "");
      formData.append("description[en]", data.description.en ?? "");
      formData.append("description[ar]", data.description.ar ?? "");
      formData.append(
        "buffet_id",
        String(data.buffet_id ?? idFromParams ?? "")
      );

      if (data.icon instanceof File) {
        formData.append("icon", data.icon);
      }

      // If editing (goal or idFromParams), use POST with _method=PUT for Laravel compatibility
      const isEdit = !!(goal?.id || idFromParams);
      if (isEdit) {
        // target id: goal.id or idFromParams
        const targetId = goal?.id ?? idFromParams;
        formData.append("_method", "PUT");
        const url = `${process.env.NEXT_PUBLIC_API_URL}/buffet-categories/${targetId}`;
        console.log("Sending update to", url);
        const response = await axios.post(url, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log("Update response:", response);
        const saved = extract(response);
        // reset to saved values (if backend returns them)
        if (saved) {
          reset({
            title: { en: saved.title?.en ?? "", ar: saved.title?.ar ?? "" },
            description: {
              en: saved.description?.en ?? "",
              ar: saved.description?.ar ?? "",
            },
            buffet_id: saved.buffet_id ?? 0,
            icon: null,
          });
          setImagePreview(saved.media_url ?? imagePreview);
        }
        setSnackbar({
          message: response.data?.message ?? "تم التحديث بنجاح",
          severity: "success",
        });
      } else {
        // create
        const url = `${process.env.NEXT_PUBLIC_API_URL}/buffet-categories`;
        console.log("Sending create to", url);
        const response = await axios.post(url, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log("Create response:", response);
        const saved = extract(response);
        if (saved) {
          reset({
            title: { en: saved.title?.en ?? "", ar: saved.title?.ar ?? "" },
            description: {
              en: saved.description?.en ?? "",
              ar: saved.description?.ar ?? "",
            },
            buffet_id: saved.buffet_id ?? 0,
            icon: null,
          });
          setImagePreview(saved.media_url ?? null);
        }
        setSnackbar({
          message: response.data?.message ?? "تم الحفظ بنجاح",
          severity: "success",
        });
      }
    } catch (err) {
      const error = err as AxiosError<any>;
      console.error("Submit error:", error.response?.data ?? error);
      setSnackbar({
        message:
          error?.response?.data?.message ||
          (error?.response?.data?.errors
            ? JSON.stringify(error.response.data.errors)
            : "حدث خطأ أثناء الحفظ"),
        severity: "error",
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Title */}
      <FormControl error={!!errors.title?.ar}>
        <Controller
          control={control}
          name="title.ar"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item}
              helperText={errors.title?.ar?.message as string | undefined}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* English Title */}

      <FormControl error={!!errors.title?.en}>
        <Controller
          control={control}
          name="title.en"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item_en}
              helperText={errors.title?.en?.message as string | undefined}
              fullWidth

            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.description?.ar}>
        <Controller
          control={control}
          name="description.ar"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_des_ar}
              helperText={errors.description?.ar?.message as string | undefined}
              fullWidth
              multiline
              rows={2}
            />
          )}
        />
      </FormControl>

      {/* English Description */}
      <FormControl error={!!errors.description?.en}>
        <Controller
          control={control}
          name="description.en"


          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_des_en}
              helperText={errors.description?.en?.message as string | undefined}
              fullWidth
              multiline
              rows={2}

            />
          )}
        />
      </FormControl>

      {/* Buffet Select */}
      <FormControl fullWidth error={!!errors.buffet_id}>
        <InputLabel id="buffet_id">{dict.buffet.buffet_breanch}</InputLabel>
        <Controller
          control={control}
          name="buffet_id"
          render={({ field }) => (
            <Select
              {...field}
              labelId="buffet_id"
              label={dict.buffet.buffet_breanch}
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
            >
              {Array.isArray(buffetList) &&
                buffetList.map((b: any) => (
                  <MenuItem key={b.id} value={b.id}>
                    {b?.name?.[lang] ?? b?.name?.en ?? "—"}
                  </MenuItem>
                ))}
            </Select>
          )}
        />
      </FormControl>

      {/* Image Upload */}
      <FormControl fullWidth error={!!errors.icon}>
        <Controller
          control={control}
          name="icon"
          render={({ field: { onChange } }) => (
            <>
              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
              >
                {dict.actions?.upload_icon ?? "رفع الصورة"}
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={(e) => {
                    const file = e.target.files?.[0] ?? null;
                    setSelectedImage(file);
                    if (file) {
                      const previewUrl = URL.createObjectURL(file);
                      setImagePreview(previewUrl);
                      onChange(file);
                    } else {
                      handleRemoveImage(onChange);
                    }
                  }}
                />
              </Button>

              {imagePreview && (
                <Box mt={2} display="flex" alignItems="center" gap={2}>
                  <Box
                    component="img"
                    src={imagePreview}
                    alt="Preview"
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 2,
                      objectFit: "cover",
                      border: "1px solid #ddd",
                    }}
                  />
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleRemoveImage(onChange)}
                  >
                    {dict.actions?.remove ?? "إزالة"}
                  </Button>
                </Box>
              )}

              {errors.icon && (
                <Typography color="error" variant="caption">
                  {errors.icon.message as string}
                </Typography>
              )}
            </>
          )}
        />
      </FormControl>

      {/* Submit */}

      <Box className="md:col-span-2" display="flex" justifyContent="end">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={<SaveAsIcon />}
        >
          {dict.actions?.save ?? "حفظ البيانات"}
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
