"use client";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  FormHelperText,
  TextareaAutosize,
  Typography,
} from "@mui/material";
import { useParams } from "next/navigation";
import Image from "next/image";
import { AxiosError } from "axios";

import { show, store } from "@/lib/api/apiService";
import SnackbarAlert from "@/components/Snackbar";
import { z } from "zod";

//
// ✅ Zod schema
//
interface BuffetOrderResponse {
  message?: string;
}

// ...
const orderSchema = z.object({
  notes: z.string().optional(),
  user_id: z.coerce.number().optional(),
});

type BuffetOrderFormValues = z.infer<typeof orderSchema>;

export default function BuffetOrderForm({
  dict,
  lang,
}: {
  dict: any;
  lang: string;
}) {
  const { id } = useParams();
  const [buffet, setBuffet] = useState<any>(null);
  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [snackbar, setSnackbar] = useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  //
  // ✅ React Hook Form setup
  //
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BuffetOrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      notes: "",
      user_id: undefined,
    },
  });

  //
  // ✅ Fetch buffet & category
  //
  useEffect(() => {
    const fetchBuffet = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const { data: buffetData } = (await show(
          "buffet-items",
          id as string
        )) as any;
        setBuffet(buffetData);

        if (buffetData.buffet_category_id) {
          const { data: categoryData } = await show(
            "buffet-categories",
            buffetData?.buffet_category_id
          );
          setCategory(categoryData);
        }
      } catch (err) {
        setSnackbar({
          message: "فشل تحميل بيانات البوفيه 😢",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBuffet();
  }, [id]);

  //
  // ✅ Submit function
  //
  const onSubmit = async (formData: BuffetOrderFormValues) => {
    if (!buffet) return;

    const payload = {
      buffet_item_id: buffet.id,
      buffet_item_total: buffet.price,
      total: buffet.price,
      notes: formData.notes,
      user_id: formData.user_id ?? null,
    };

    try {
      const res = (await store(
        "buffet-orders",
        payload
      )) as BuffetOrderResponse;
      setSnackbar({
        message: res?.message || "تم إنشاء الطلب بنجاح ✅",
        severity: "success",
      });
      reset();
    } catch (error) {
      const err = error as AxiosError<any>;
      console.error(err);
      setSnackbar({
        message:
          err.response?.data?.message ||
          dict.buffet.order_failed ||
          "حدث خطأ أثناء إنشاء الطلب 😢",
        severity: "error",
      });
    }
  };

  //
  // ✅ Loading & not found states
  //
  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <CircularProgress />
      </div>
    );

  if (!buffet)
    return (
      <Typography align="center" sx={{ mt: 5 }}>
        {dict.buffet.not_found || "لم يتم العثور على البوفيه"}
      </Typography>
    );

  //
  // ✅ Render buffet details + form
  //
  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6 mt-8 sm:space-y-6 lg:space-x-2.5 md  rounded-3xl border border-gray-200 p-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <Image
          src={buffet.image_url || "/images/buffet/restaurant.png"}
          width={250}
          height={250}
          alt={buffet.name[lang] || "default"}
          className="rounded-3xl"
        />

        <div className="flex flex-col gap-4 md:items-start items-center">
          <h1 className="font-bold sm:text-1xl lg:text-1xl md:text-2xl ">
            {dict.buffet.buffet_item_name} : {buffet.name[lang]}
          </h1>

          <div className="flex md:items-center sm:gap-5 lg:gap-1 md:gap-2 md:justify-center">
            <h1 className="">
              {dict.buffet.buffet_item_desc} : {buffet.description[lang]}
            </h1>
          </div>

          <Typography color="text.secondary">
            {dict.buffet.buffet_item_price} : {buffet.price}
          </Typography>

          <Typography>
            {dict.buffet.Category_name} :{" "}
            {category ? category.title[lang] : dict.buffet.no_category}
          </Typography>

          <div className="flex items-center gap-2">
            <span>{dict.buffet.buffet_status_product} :</span>
            <div
              className={`w-3 h-3 rounded-full ${
                buffet.is_active ? "bg-green-500" : "bg-red-500"
              }`}
            ></div>
            <span>
              {buffet.is_active
                ? dict.buffet.buffet_active
                : dict.buffet.buffet_inActive}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span>{dict.buffet.buffet_pervilage}</span>
            <div
              className={`px-4 py-1 rounded-md text-sm font-semibold ${
                buffet.type?.toLowerCase() === "vip"
                  ? "bg-black text-yellow-400 border border-yellow-500"
                  : "text-empty bg-gray-200"
              }`}
            >
              {buffet.type?.toUpperCase() || "—"}
            </div>
          </div>
        </div>
      </div>

      {/* Notes Field */}
      <FormControl fullWidth error={!!errors.notes}>
        <Controller
          control={control}
          name="notes"
          render={({ field }) => (
            <TextareaAutosize
              {...field}
              minRows={5}
              placeholder={dict.buffet.buffet_order_note}
              style={{
                width: "100%",
                border: "2px solid #ccc",
                borderRadius: "10px",
                padding: "10px",
                backgroundColor: "#fff",
              }}
              disabled={isSubmitting}
            />
          )}
        />
      </FormControl>

      {/* Submit Button */}
      <Box display="flex" justifyContent="center">
        <Button
          type="submit"
          variant="contained"
          color={buffet.is_active ? "primary" : "success"}
          disabled={isSubmitting || !buffet.is_active}
          sx={{
            width: "25%",
            py: 1.5,
            opacity: buffet.is_active ? 1 : 0.6,
            cursor: buffet.is_active ? "pointer" : "not-allowed",
          }}
        >
          {!buffet.is_active
            ? dict.buffet.buffet_inActive || "المنتج غير متاح"
            : isSubmitting
            ? dict.buffet.submitting || "جاري الإرسال..."
            : dict.buttons.send || "إرسال الطلب"}
        </Button>
      </Box>

      {/* Snackbar */}
      {snackbar && (
        <SnackbarAlert
          message={snackbar.message}
          severity={snackbar.severity}
        />
      )}
    </Box>
  );
}
