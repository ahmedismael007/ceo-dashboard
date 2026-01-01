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
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import axios, { AxiosError } from "axios";
import { useParams } from "next/navigation";
import SnackbarAlert from "@/components/common/Snackbar";
import { show, useIndex } from "@/lib/api/apiService";
import { addProduct, GetProductSchema } from "./ProductSchema";

export default function ProductForm({
  dict,
  lang,
  defaultValues,
  goal,
}: {
  dict: any;
  lang: string;
  defaultValues?: addProduct;
  goal?: any;
}) {
  const params = useParams();
  const buffetId = params?.id as string | undefined;
  const { data: buffetCats } = useIndex<{ data: any[] }>(
    "buffet/buffet-categories"
  );

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error";
  } | null>(null);

  const [imagePreview, setImagePreview] = React.useState<string | null>(
    goal?.image_url || goal?.media_url || null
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
      is_active: "1",
      type: "employee",
      image: null,
      image_url: null,
      media_url: null,
      ...defaultValues,
    },
  });

  /** 🕒 format backend time (2025-10-21T12:40:00.000000Z → 12:40) */
  const formatTime = (time?: string) => (time ? time.slice(11, 16) : "");

  /** 🧭 Fetch existing product if editing */
  React.useEffect(() => {
    if (goal || !buffetId) return;
    (async () => {
      try {
        const { data } = await show<addProduct>(
          "buffet/buffet-items",
          buffetId
        );
        reset({
          ...data,
          from: formatTime(data.from),
          to: formatTime(data.to),
          is_active: data.is_active ? "1" : "0",
          image: null,
        });
        setImagePreview(data.image_url || data.media_url || null);
      } catch {
        setSnackbar({
          message: "فشل تحميل بيانات المنتج",
          severity: "error",
        });
      }
    })();
  }, [goal, buffetId, reset]);

  /** 🖼️ Remove image */
  const handleRemoveImage = (onChange?: (v: any) => void) => {
    setImagePreview(null);
    fileInputRef.current && (fileInputRef.current.value = "");
    onChange?.(null);
  };

  /** 💾 Submit form */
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
      if (data.image instanceof File) formData.append("image", data.image);

      const base = `${process.env.NEXT_PUBLIC_API_URL}/buffet/buffet-items`;
      const url = goal?.id ? `${base}/${goal.id}` : base;
      if (goal?.id) formData.append("_method", "PUT"); // Laravel style update

      const res = await axios.post(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Accept-Language": `${lang}`,
        },
      });

      const saved = res.data?.data;
      setImagePreview(saved?.image_url || saved?.media_url || imagePreview);
      setSnackbar({
        message: res.data?.message || "تم الحفظ بنجاح ",
        severity: "success",
      });
    } catch (err) {
      const error = err as AxiosError<any>;
      setSnackbar({
        message: error.response?.data?.message || "حدث خطأ أثناء الحفظ ",
        severity: "error",
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
      noValidate
    >
      {/* Names */}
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

      {/*Descriptions */}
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
                multiline
              />
            )}
          />
        </FormControl>
      ))}

      {/* Category */}
      <FormControl fullWidth error={!!errors.buffet_category_id}>
        <InputLabel>{dict.buffet.buffet_breanch}</InputLabel>
        <Controller
          control={control}
          name="buffet_category_id"
          render={({ field }) => (
            <Select {...field} label={dict.buffet.buffet_breanch}>
              {Array.isArray(buffetCats?.data) &&
                buffetCats.data.map((cat: any) => (
                  <MenuItem key={cat.id} value={cat.id}>
                    <h1 className="">
                      {cat.title?.[lang] ?? cat.title?.en ?? "—"}
                    </h1>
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

      {/* ⏰ From / To */}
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
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
          )}
        />
      ))}

      {/* 🔘 Active */}
      <Controller
        control={control}
        name="is_active"
        render={({ field }) => (
          <Select {...field} label={dict.buffet.buffet_status_product}>
            <MenuItem value={"0"}>{dict.buffet.buffet_active}</MenuItem>
            <MenuItem value={"1"}>{dict.buffet.buffet_inActive}</MenuItem>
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
                    const file = e.target.files?.[0];
                    if (file) {
                      const preview = URL.createObjectURL(file);
                      setImagePreview(preview);
                      onChange(file);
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
                    {dict.buttons?.delete ?? "إزالة"}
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
          startIcon={<SaveAsIcon />}
          disabled={isSubmitting}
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
