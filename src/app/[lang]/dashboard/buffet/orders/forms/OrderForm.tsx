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
import SnackbarAlert from "@/components/common/Snackbar";
import { useSubmit } from "@/hooks/useSubmit";
import { show } from "@/lib/api/apiService";
import { FormProps } from "@/types/globals";
import { orderSchema, type OrderSchema } from "./OrderFormSchema";

export default function OrderForm({
  dict,
  lang,
  defaultValues,
}: FormProps<OrderSchema>) {
  const params = useParams();
  const orderId = params?.id as string | undefined;

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const [loading, setLoading] = React.useState(false);

  // ✅ Unified submit handler
  const { submit } = useSubmit({
    resource: "/buffet-orders",
    mode: orderId ? "update" : "create",
    id: orderId,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.message || "تم حفظ الطلب بنجاح ✅",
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

  // ✅ React Hook Form
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<OrderSchema>({
    resolver: zodResolver(orderSchema),
    defaultValues,
  });

  // ✅ Fetch order if editing
  React.useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      setLoading(true);
      try {
        const { data } = await show<OrderSchema>("orders", orderId);
        reset(data);
      } catch (err) {
        console.error(err);
        setSnackbar({
          message: "فشل تحميل بيانات الطلب 😢",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* 🧍‍♂️ User ID */}
      <FormControl fullWidth error={!!errors.user_id}>
        <Controller
          control={control}
          name="user_id"
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label={dict.order?.user_id || "رقم المستخدم"}
              helperText={errors.user_id?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* 📝 Notes */}
      <FormControl fullWidth error={!!errors.notes}>
        <Controller
          control={control}
          name="notes"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.order?.notes || "ملاحظات الطلب"}
              multiline
              rows={3}
              helperText={errors.notes?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* 💰 Total */}
      <FormControl fullWidth error={!!errors.total}>
        <Controller
          control={control}
          name="total"
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label={dict.order?.total || "إجمالي السعر"}
              helperText={errors.total?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* 📦 Status */}
      <FormControl fullWidth error={!!errors.status}>
        <InputLabel id="status-label">
          {dict.order?.status || "حالة الطلب"}
        </InputLabel>
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <Select
              {...field}
              labelId="status-label"
              label={dict.order?.status || "حالة الطلب"}
              disabled={loading}
            >
              <MenuItem value="pending">
                {dict.order?.pending || "قيد الانتظار"}
              </MenuItem>
              <MenuItem value="completed">
                {dict.order?.completed || "مكتمل"}
              </MenuItem>
              <MenuItem value="canceled">
                {dict.order?.canceled || "ملغي"}
              </MenuItem>
            </Select>
          )}
        />
        <FormHelperText>
          {errors.status?.message as string | undefined}
        </FormHelperText>
      </FormControl>

      {/* 💾 Submit */}
      <Box className="md:col-span-2" display="flex" justifyContent="end">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          startIcon={<SaveAsIcon />}
          disabled={isSubmitting || loading}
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
