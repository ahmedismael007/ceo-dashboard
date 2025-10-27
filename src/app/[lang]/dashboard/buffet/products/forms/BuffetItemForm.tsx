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
import { show, useIndex } from "@/lib/api/apiService";
import { addProduct, GetProductSchema } from "./ProductSchema";

interface FormProps<T> {
  dict: any;
  lang: string;
  defaultValues?: T;
  goal?: any;
}

export default function ProductForm({
  dict,
  lang,
  defaultValues,
  goal,
}: FormProps<addProduct>) {
  const params = useParams();
  const buffetId = params?.id as string | undefined;
  const { data: buffetCatData } = useIndex("buffet-categories");

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const [imagePreview, setImagePreview] = React.useState<string | null>(
    goal?.media_url ?? null
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const {
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<addProduct>({
    resolver: zodResolver(GetProductSchema(dict, lang)),
    defaultValues: {
      name: { en: "", ar: "" },
      description: { en: "", ar: "" },
      buffet_category_id: 0,
      price: "0",
      from: "",
      to: "",
      is_active: false,
      type: "employee",
      image: null,
      ...defaultValues,
    },
  });

  /** ✅ Format Laravel time (e.g. 2025-10-21T12:40:00.000000Z → 12:40) */
  const formatTime = (time: string | null | undefined) => {
    if (!time) return "";
    return time.slice(11, 16); // take HH:mm only
  };

  /** ✅ If editing, fetch existing buffet item */
  React.useEffect(() => {
    const fetchBuffet = async () => {
      if (!buffetId || goal) return;
      try {
        const { data } = await show<addProduct>("buffet-items", buffetId);
        reset({
          ...data,
          from: formatTime(data.from),
          to: formatTime(data.to),
          image: null,
        });
        setImagePreview(data.media_url ?? null);
      } catch {
        setSnackbar({
          message: "فشل تحميل بيانات البوفيه 😢",
          severity: "error",
        });
      }
    };
    fetchBuffet();
  }, [buffetId, goal, reset]);

  /** ✅ Image remove handler */
  const handleRemoveImage = (onChange?: (v: any) => void) => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onChange?.(null);
  };

  /** ✅ Submit handler */
  const onSubmit = async (data: addProduct) => {
    try {
      const formData = new FormData();
      formData.append("buffet_category_id", String(data.buffet_category_id));
      formData.append("name[en]", data.name.en);
      formData.append("name[ar]", data.name.ar);
      formData.append("description[en]", data.description.en);
      formData.append("description[ar]", data.description.ar);
      formData.append("price", String(data.price));
      formData.append("from", data.from);
      formData.append("to", data.to);
      formData.append("is_active", data.is_active ? "1" : "0");
      formData.append("type", data.type);
      if (data.image) formData.append("image", data.image as File);

      const base = `${process.env.NEXT_PUBLIC_API_URL}/buffet-items`;
      const url = goal?.id ? `${base}/${goal.id}` : base;

      const response = await axios.post(url, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSnackbar({
        message: response.data?.message || "تم الحفظ بنجاح ✅",
        severity: "success",
      });
    } catch (err) {
      const error = err as AxiosError<any>;
      setSnackbar({
        message: error.response?.data?.message || "حدث خطأ أثناء الحفظ 😢",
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
      {/* 🏷️ Names */}
      {["ar", "en"].map((key) => (
        <FormControl key={key} error={!!errors.name?.[key]}>
          <Controller
            control={control}
            name={`name.${key}` as any}
            render={({ field }) => (
              <TextField
                {...field}
                label={
                  key === "ar"
                    ? dict.buffet.buffet_item
                    : dict.buffet.buffet_item_en
                }
                helperText={errors.name?.[key]?.message}
                fullWidth
              />
            )}
          />
        </FormControl>
      ))}

      {/* 📝 Descriptions */}
      {["ar", "en"].map((key) => (
        <FormControl key={key} error={!!errors.description?.[key]}>
          <Controller
            control={control}
            name={`description.${key}` as any}
            render={({ field }) => (
              <TextField
                {...field}
                label={
                  key === "ar"
                    ? dict.buffet.buffet_category_des_ar
                    : dict.buffet.buffet_category_des_en
                }
                helperText={errors.description?.[key]?.message}
                fullWidth
              />
            )}
          />
        </FormControl>
      ))}

      {/* 🧭 Category */}
      <FormControl fullWidth error={!!errors.buffet_category_id}>
        <InputLabel>{dict.buffet.buffet_breanch}</InputLabel>
        <Controller
          control={control}
          name="buffet_category_id"
          render={({ field }) => (
            <Select {...field} label={dict.buffet.buffet_breanch}>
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

      {/* 💰 Price */}
      <Controller
        control={control}
        name="price"
        render={({ field }) => (
          <TextField
            {...field}
            label={dict.buffet.buffet_item_price}
            type="number"
            helperText={errors.price?.message}
            fullWidth
          />
        )}
      />

      {/* ⏰ Time range */}
      {["from", "to"].map((key) => (
        <Controller
          key={key}
          control={control}
          name={key as "from" | "to"}
          render={({ field }) => (
            <TextField
              {...field}
              type="time"
              label={
                key === "from"
                  ? dict.buffet.buffet_item_from
                  : dict.buffet.buffet_item_to
              }
              helperText={errors[key]?.message}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
          )}
        />
      ))}

      {/* 🔘 Status */}
      <Controller
        control={control}
        name="is_active"
        render={({ field }) => (
          <Select {...field} label={dict.buffet.buffet_status_product}>
            <MenuItem value="1">{dict.buffet.buffet_active}</MenuItem>
            <MenuItem value="0">{dict.buffet.buffet_inActive}</MenuItem>
          </Select>
        )}
      />

      {/* 👥 Type */}
      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <Select {...field} label={dict.buffet.buffet_pervilage}>
            <MenuItem value="employee">{dict.buffet.buffet_type_user}</MenuItem>
            <MenuItem value="vip">VIP</MenuItem>
          </Select>
        )}
      />

      {/* 🖼️ Image */}
      <FormControl fullWidth>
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
                    if (file) {
                      const preview = URL.createObjectURL(file);
                      setImagePreview(preview);
                      onChange(file);
                      setValue("image", file);
                    } else handleRemoveImage(onChange);
                  }}
                />
              </Button>

              {imagePreview && (
                <Box mt={2} display="flex" alignItems="center" gap={2}>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-20 h-20 rounded-lg object-cover border"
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
            </>
          )}
        />
      </FormControl>

      {/* 💾 Submit */}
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
