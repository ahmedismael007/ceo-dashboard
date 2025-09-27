"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  FormControlLabel,
  Checkbox,
  InputLabel,
  FormHelperText,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { useSubmit } from "@/hooks/useSubmit";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { show } from "@/lib/api/apiService";
import { AccountFormValues, getAccountSchema } from "./accountSchema";
import { FormProps } from "@/types/globals";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/Snackbar";
import { activityOptions } from "@/data/activity.data";
import { useFlatAccounts } from "@/hooks/useFlatAccounts";
import { normalizeFormData } from "@/lib/utils/normalizeFormData";

export default function AccountForm({
  dict,
  lang,
}: FormProps<AccountFormValues>) {
  const params = useParams();

  const isEditMode = Boolean(params.id);

  const { flatAccounts } = useFlatAccounts(lang);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: AccountFormValues = {
    parent_id: 0,
    name: { ar: "", en: "" },
    activity: "",
    is_bank: false,
    is_payment_enabled: false,
    show_in_expense_claims: false,
  };

  const { submit, loading } = useSubmit({
    resource: "accounting/chart-of-accounts",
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
  } = useForm<AccountFormValues>({
    resolver: zodResolver(getAccountSchema(dict, lang)),
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<AccountFormValues>(
          "accounting/chart-of-accounts",
          params.id as string
        );

        const defaultValues = normalizeFormData(data);

        reset({
          ...emptyDefaults,
          ...defaultValues,
          is_bank: Boolean(defaultValues.is_bank),
          is_payment_enabled: Boolean(defaultValues.is_payment_enabled),
          show_in_expense_claims: Boolean(defaultValues.show_in_expense_claims),
        });
      })();
    }
  }, [params.id, reset, isEditMode]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit, (errors) => {
        console.log("Validation Errors:", errors);
      })}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      <Box className="md:col-span-2">
        <Typography variant="h6">بيانات الحساب (مطلوب)</Typography>
      </Box>

      <FormControl error={!!errors.parent_id}>
        <InputLabel shrink>الحساب الرئيسي / الأب</InputLabel>
        <Controller
          control={control}
          name="parent_id"
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ?? ""}
              displayEmpty
              label="الحساب الرئيسي / الأب"
            >
              {" "}
              <MenuItem value="" disabled>
                اختر الحساب الرئيسي{" "}
              </MenuItem>
              {flatAccounts.map((acc: any) => (
                <MenuItem key={acc.id} value={String(acc.id)}>
                  {acc.name}
                </MenuItem>
              ))}
            </Select>
          )}
        />{" "}
        <FormHelperText>{errors.parent_id?.message}</FormHelperText>
      </FormControl>

      <Controller
        control={control}
        name="name.ar"
        render={({ field }) => (
          <TextField
            {...field}
            label="الاسم باللغة العربية"
            helperText={errors.name?.ar?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="name.en"
        render={({ field }) => (
          <TextField
            {...field}
            label="الاسم باللغة الإنجليزية"
            helperText={errors.name?.en?.message}
          />
        )}
      />

      <FormControl error={!!errors.activity}>
        <InputLabel shrink>نوع التدفق النقدي</InputLabel>
        <Controller
          control={control}
          name="activity"
          render={({ field }) => (
            <Select {...field} value={field.value ?? ""} displayEmpty>
              <MenuItem value="" disabled>
                اختر نوع التدفق النقدي
              </MenuItem>
              {activityOptions.map((t) => (
                <MenuItem key={t.value} value={t.value}>
                  {t.label}
                </MenuItem>
              ))}
            </Select>
          )}
        />
        <FormHelperText>{errors.activity?.message}</FormHelperText>
      </FormControl>

      <Box className="md:col-span-2">
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography variant="h6">
              كيف يمكن استخدام هذا الحساب؟ (إختياري)
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box className="grid grid-cols-1 gap-7">
              <FormControl error={!!errors.is_payment_enabled}>
                <Controller
                  control={control}
                  name="is_payment_enabled"
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={!!field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                        />
                      }
                      label="السماح باختيار هذا الحساب للمدفوعات؟"
                    />
                  )}
                />
              </FormControl>

              <FormControl error={!!errors.show_in_expense_claims}>
                <Controller
                  control={control}
                  name="show_in_expense_claims"
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={!!field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                        />
                      }
                      label="عرض في مطالبات المصروفات؟"
                    />
                  )}
                />
              </FormControl>

              <FormControl error={!!errors.is_bank}>
                <Controller
                  control={control}
                  name="is_bank"
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={!!field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                        />
                      }
                      label="إنشاء حساب بنكي"
                    />
                  )}
                />
              </FormControl>
            </Box>
          </AccordionDetails>
        </Accordion>
      </Box>

      <Box className="md:col-span-2" display={"flex"} justifyContent={"end"}>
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
}
