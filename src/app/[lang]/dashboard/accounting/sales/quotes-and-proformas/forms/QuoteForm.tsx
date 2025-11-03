"use client";
import React from "react";
import { QuoteFormValues, getQuoteSchema } from "./quoteSchema";
import { useParams } from "next/navigation";
import useSubmit from "@/hooks/useSubmit";
import { AxiosError } from "axios";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { show } from "@/lib/api/apiService";
import { normalizeFormData } from "@/lib/utils/normalizeFormData";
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
import SnackbarAlert from "@/components/Snackbar";
import SaveAsIcon from "@mui/icons-material/SaveAs";

const QuoteForm = ({ dict, lang }: { dict: any; lang: string }) => {
  const params = useParams();

  const isEditMode = Boolean(params.id);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: QuoteFormValues = {
    quote_number: "",
    customer_id: 0,
    currency: "",
    exchange_rate: 1,
    date: "",
    due_date: "",
    purchase_order: "",
    reference: "",
    project_id: 0,
    warehouse_id: 0,
    notes: "",
    line_items: [
      {
        description: "",
        quantity: 1,
        price: 0,
        discount_percent: 0,
        tax_rate_id: 0,
        const_center_id: 0,
        item_id: 0,
      },
    ],
  };

  const { submit, loading } = useSubmit({
    resource: "accounting/quotes-and-proformas",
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
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(getQuoteSchema(dict, lang)),
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<QuoteFormValues>(
          "accounting/quotes-and-proformas",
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
      className="grid grid-cols-1 md:grid-cols-3 gap-7"
    >
      <Box className="md:col-span-2" display={"flex"} justifyContent={"end"}>
        <Controller
          control={control}
          name="quote_number"
          render={({ field }) => (
            <TextField
              {...field}
              label="رقم عرض السعر"
              helperText={errors.quote_number?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="customer_id"
          render={({ field }) => (
            <Select {...field} label="رقم عرض السعر"></Select>
          )}
        />

        <FormControl error={!!errors.customer_id}>
          <InputLabel shrink>العميل</InputLabel>
          <Controller
            control={control}
            name="customer_id"
            render={({ field }) => (
              <Select
                {...field}
                value={field.value ?? 0}
                displayEmpty
                label="الحساب الرئيسي / الأب"
              >
                <MenuItem value="" disabled>
                  اختر الحساب الرئيسي{" "}
                </MenuItem>
                {flatAccounts.map((acc: any) => (
                  <MenuItem key={acc.id} value={acc.id}>
                    {acc.name}
                  </MenuItem>
                ))}
              </Select>
            )}
          />{" "}
          <FormHelperText>{errors.customer_id?.message}</FormHelperText>
        </FormControl>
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

export default QuoteForm;
