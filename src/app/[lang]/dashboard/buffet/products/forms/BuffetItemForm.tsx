"use client";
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
import { show, useIndex } from "@/lib/api/apiService";
import { addProduct, GetProductSchema } from "./ProductSchema";
import React from "react";

interface FormProps<T> {
  dict: any;
  lang: string;
  defaultValues?: T;
  goal?: any;
}

export default function CatForms({
  dict,
  lang,
  defaultValues,
  goal,
}: FormProps<addProduct>) {
  const params = useParams();
  const buffetId = params?.id as string | undefined;

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const { data: buffetCatData } = useIndex("buffet-categories");

  const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string | null>(
    goal?.media_url || null
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [loading, setLoading] = React.useState(false);

  // --- IMPORTANT: provide initial shape that matches your schema
  const {
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<addProduct>({
    resolver: zodResolver(GetProductSchema(dict, lang)),
    defaultValues: {
      name: { en: "", ar: "" },
      description: { en: "", ar: "" },
      buffet_category_id: 0,
      price: "0",
      from: "0",
      to: "0",
      is_active: false,
      type: "employee",
      image: null,
    },
  });

  React.useEffect(() => {
    if (goal) {
      reset({
        name: {
          en: goal?.title?.en ?? "",
          ar: goal?.title?.ar ?? "",
        },
        description: {
          en: goal?.description?.en ?? "",
          ar: goal?.description?.ar ?? "",
        },
        buffet_category_id: goal?.buffet_id ?? 0,
        price: goal?.price ?? "0",
        from: goal?.from ?? "0",
        to: goal?.to ?? "0",
        is_active: goal?.is_active ?? false,
        type: goal?.type ?? "employee",
        image: null,
      });

      setImagePreview(goal?.media_url ?? null);
      setSelectedImage(null);
    } else if (defaultValues) {
      reset(defaultValues as any);
      setImagePreview((defaultValues as any)?.media_url ?? null);
    }
    const fetchBuffet = async () => {
      if (!buffetId) return;
      setLoading(true);
      try {
        const { data } = await show<addProduct>("buffet-items", buffetId);
        reset({
          ...data,
          buffet_category_id: data.buffet_category_id,
        });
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
  }, [goal, defaultValues, reset, buffetId]);

  const handleRemoveImage = (onChange?: (v: any) => void) => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";

    if (onChange) onChange(null);
    else setValue("image" as any, null);
  };

  const onSubmit = async (data: addProduct) => {
    try {
      const formData = new FormData();
      formData.append(
        "buffet_category_id",
        String(data.buffet_category_id ?? "")
      );
      formData.append("name[en]", data.name.en);
      formData.append("name[ar]", data.name.ar);
      formData.append("description[en]", data.description.en);
      formData.append("description[ar]", data.description.ar);
      formData.append("price", String(data.price ?? 0));
      formData.append("from", String(data.from ?? 0));
      formData.append("to", String(data.to ?? 0));
      formData.append("is_active", data.is_active ? "1" : "0");
      formData.append("type", data.type);

      if (data.image) {
        formData.append("image", data.image as File);
      }

      console.log("FormData entries:");
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      const base = `${process.env.NEXT_PUBLIC_API_URL}/buffet-items`;
      const url = goal?.id ? `${base}/${goal.id}` : base;

      const axiosConfig = {
        method: "post" as const,
        url,
        data: formData,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      const response = await axios(axiosConfig);
      setSnackbar({
        message: response.data?.message || "تم الحفظ بنجاح ✅",
        severity: "success",
      });
    } catch (err) {
      const error = err as AxiosError<any>;
      console.error("Submit error:", error.response?.data ?? error);
      setSnackbar({
        message:
          error.response?.data?.message ||
          error.response?.data?.errors?.[0] ||
          "حدث خطأ أثناء الحفظ 😢",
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
      {/* Arabic name */}
      <FormControl error={!!errors.name?.[lang]}>
        <Controller
          control={control}
          name={`name.${lang}` as any}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item}
              helperText={errors.name?.[lang]?.message as string | undefined}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* English Title */}
      <FormControl error={!!errors.name?.en}>
        <Controller
          control={control}
          name="name.en" // English field
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item_en}
              helperText={errors.name?.en?.message as string | undefined}
              fullWidth
            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.description?.[lang]}>
        <Controller
          control={control}
          name={`description.${lang}` as any}
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_category_des_ar}
              helperText={
                errors.description?.[lang]?.message as string | undefined
              }
              fullWidth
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
            />
          )}
        />
      </FormControl>

      {/* Buffet category select */}
      <FormControl fullWidth error={!!errors.buffet_category_id}>
        <InputLabel id="buffet_category_id">
          {dict.buffet.buffet_breanch}
        </InputLabel>
        <Controller
          control={control}
          name="buffet_category_id"
          render={({ field }) => (
            <Select
              {...field}
              labelId="buffet_category_id"
              label={dict.buffet.buffet_breanch}
              value={field.value ?? ""}
              onChange={(e) => field.onChange(e.target.value)}
            >
              {Array.isArray(buffetCatData?.data) &&
                buffetCatData.data.map((cat: any) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat?.title?.[lang] ?? cat?.title?.en ?? "—"}
                  </MenuItem>
                ))}
            </Select>
          )}
        />
      </FormControl>
      <FormControl fullWidth error={!!errors.price}>
        <Controller
          control={control}
          name="price"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item_price}
              type="number"
              fullWidth
              variant="outlined"
              margin="normal"
              helperText={errors.price?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      {/* From Time */}
      <FormControl fullWidth error={!!errors.from}>
        <Controller
          control={control}
          name="from"
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={dict.buffet.buffet_item_from}
              type="time"
              fullWidth
              variant="outlined"
              margin="normal"
              InputLabelProps={{ shrink: true }}
              helperText={errors.from?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      {/* To Time */}
      <FormControl fullWidth error={!!errors.to}>
        <Controller
          control={control}
          name="to"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item_to}
              type="time"
              value={field.value ?? ""}
              fullWidth
              variant="outlined"
              margin="normal"
              InputLabelProps={{ shrink: true }}
              helperText={errors.to?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      {/* Is Active */}
      <FormControl fullWidth margin="normal" error={!!errors.is_active}>
        <InputLabel id="is_active-label">
          {dict.buffet.buffet_status_product}
        </InputLabel>
        <Controller
          control={control}
          name="is_active"
          render={({ field }) => (
            <Select
              {...field}
              labelId="is_active-label"
              value={field.value ?? ""}
              label={dict.buffet.buffet_status_product}
            >
              <MenuItem value="1">{dict.buffet.buffet_active}</MenuItem>
              <MenuItem value="0">{dict.buffet.buffet_inActive}</MenuItem>
            </Select>
          )}
        />
      </FormControl>

      {/* Type */}
      <FormControl fullWidth margin="normal" error={!!errors.type}>
        <InputLabel id="type-label">{dict.buffet.buffet_pervilage}</InputLabel>
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <Select
              {...field}
              labelId="type-label"
              label="Type"
              value={field.value ?? ""}
            >
              <MenuItem value="employee">
                {dict.buffet.buffet_type_user}
              </MenuItem>
              <MenuItem value="vip">VIP</MenuItem>
            </Select>
          )}
        />
      </FormControl>

      {/* Image Upload */}
      <FormControl fullWidth margin="normal" error={!!errors?.image}>
        <Controller
          control={control}
          name="image"
          render={({ field: { onChange } }) => (
            <>
              <Button
                variant="outlined"
                component="label"
                startIcon={<CloudUploadIcon />}
              >
                {dict.buffet.upload_image}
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
                      setValue("image", file, { shouldValidate: true });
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
                    alt="Icon Preview"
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
                    Remove
                  </Button>
                </Box>
              )}

              {errors.image && (
                <Typography color="error" variant="caption">
                  {errors.image.message as string}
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
