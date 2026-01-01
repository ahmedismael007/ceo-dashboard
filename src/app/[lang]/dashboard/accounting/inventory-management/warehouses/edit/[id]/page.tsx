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
import { useIndex } from "@/lib/api/apiService";
import { Account, flattenAccounts } from "@/lib/utils/flattenAccounts";
import { FormProps } from "@/types/globals";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/common/Snackbar";
import { activityOptions } from "@/data/activity.data";
import {
  AccountFormValues,
  getAccountSchema,
} from "../../../../accountant/chart-of-accounts/forms/accountSchema";

export default function AccountForm({
  dict,
  lang,
  defaultValues,
}: FormProps<AccountFormValues>) {
  const params = useParams();
  const { data: accounts } = useIndex<Account>("accounting/warehouses");
  const flatAccounts = React.useMemo(
    () => flattenAccounts(accounts ?? [], lang),
    [accounts]
  );

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const { submit, loading } = useSubmit({
    resource: "accounting/warehouses",
    mode: defaultValues ? "update" : "create",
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
    defaultValues,
  });

  React.useEffect(() => {
    if (defaultValues) {
      reset({
        ...defaultValues,
        is_bank: Boolean(defaultValues.is_bank),
        is_payment_enabled: Boolean(defaultValues.is_payment_enabled),
        show_in_expense_claims: Boolean(defaultValues.show_in_expense_claims),
      });
    }
  }, [defaultValues, reset]);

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
          defaultValue=""
          render={({ field }) => (
            <Select {...field} displayEmpty label="الحساب الرئيسي / الأب">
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

      <FormControl error={!!errors.name?.[lang]}>
        <Controller
          control={control}
          name="name.ar"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الاسم باللغة العربية"
              helperText={errors.name?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      <FormControl error={!!errors.name?.["en"]}>
        <Controller
          control={control}
          name="name.en"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label="الاسم باللغة الإنجليزية"
              helperText={errors.name?.[lang]?.message}
            />
          )}
        />
      </FormControl>

      <FormControl error={!!errors.activity}>
        <InputLabel shrink>نوع التدفق النقدي</InputLabel>
        <Controller
          control={control}
          name="activity"
          defaultValue=""
          render={({ field }) => (
            <Select {...field} displayEmpty label="نوع التدفق النقدي">
              {" "}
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
        />{" "}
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
                  defaultValue={false}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={field.value === true}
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
                  defaultValue={false}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={field.value === true}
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
                  defaultValue={false}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={field.value === true}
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
