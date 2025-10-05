"use client";
import React from "react";
import { FormProps } from "@/types/globals";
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
  CircularProgress,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import SnackbarAlert from "@/components/Snackbar";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { FixedAssetFormValues, getFixedAssetSchema } from "./fixedAssetSchema";
import { useFlatAccounts } from "@/hooks/useFlatAccounts";

const FixedAssetForm = ({ dict, lang }: FormProps<FixedAssetFormValues>) => {
  const { flatAccounts: accounts } = useFlatAccounts(lang);

  const params = useParams();

  const isEditMode = Boolean(params.id);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: FixedAssetFormValues = {
    asset_number: "",
    name: "",
    purchase_date: "",
    purchase_cost: 0,
    salvage_value: 0,
    life_in_months: 0,
    depreciation_start_month: "",
    fixed_asset_account: 0,
    depreciation_account: 0,
    accumulated_depreciation_account: 0,
    notes: "",
    cost_center_id: 0,
    project_id: 0,
  };

  const { submit, loading } = useSubmit<FixedAssetFormValues>({
    resource: "accounting/fixed-assets",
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
  } = useForm<FixedAssetFormValues>({
    resolver: zodResolver(getFixedAssetSchema(dict, lang)) as any,
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<FixedAssetFormValues>(
          "accounting/fixed-assets",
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
      className="p-4"
    >
      <Grid container spacing={3}>
        {/* Asset Number */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="asset_number"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.asset_number}
                fullWidth
                error={!!errors.asset_number}
                helperText={errors.asset_number?.message}
              />
            )}
          />
        </Grid>

        {/* Name */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.name}
                fullWidth
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
        </Grid>

        {/* Purchase Date */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="purchase_date"
            render={({ field }) => (
              <TextField
                {...field}
                type="date"
                label={dict.attributes.purchase_date}
                InputLabelProps={{ shrink: true }}
                fullWidth
                error={!!errors.purchase_date}
                helperText={errors.purchase_date?.message}
              />
            )}
          />
        </Grid>

        {/* Purchase Cost */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="purchase_cost"
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label={dict.attributes.purchase_cost}
                fullWidth
                error={!!errors.purchase_cost}
                helperText={errors.purchase_cost?.message}
              />
            )}
          />
        </Grid>

        {/* Salvage Value */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="salvage_value"
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label={dict.attributes.salvage_value}
                fullWidth
                error={!!errors.salvage_value}
                helperText={errors.salvage_value?.message}
              />
            )}
          />
        </Grid>

        {/* Life in Months */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="life_in_months"
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label={dict.attributes.life_in_months}
                fullWidth
                error={!!errors.life_in_months}
                helperText={errors.life_in_months?.message}
              />
            )}
          />
        </Grid>

        {/* Depreciation Start Month */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="depreciation_start_month"
            render={({ field }) => (
              <TextField
                {...field}
                type="date"
                label={dict.attributes.depreciation_start_month}
                InputLabelProps={{ shrink: true }}
                fullWidth
                error={!!errors.depreciation_start_month}
                helperText={errors.depreciation_start_month?.message}
              />
            )}
          />
        </Grid>

        {/* Fixed Asset Account */}
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl error={!!errors.fixed_asset_account} fullWidth>
            <InputLabel shrink>
              {dict.attributes.fixed_asset_account}
            </InputLabel>
            <Controller
              control={control}
              name="fixed_asset_account"
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ?? 0}
                  label={dict.attributes.fixed_asset_account}
                >
                  <MenuItem value="" disabled>
                    اختر الحساب الرئيسي
                  </MenuItem>
                  {accounts.map((acc: any) => (
                    <MenuItem key={acc.id} value={acc.id}>
                      {acc.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />{" "}
            <FormHelperText>
              {errors.depreciation_account?.message}
            </FormHelperText>
          </FormControl>
        </Grid>

        {/* Depreciation Account */}
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl error={!!errors.depreciation_account} fullWidth>
            <InputLabel shrink>
              {dict.attributes.depreciation_account}
            </InputLabel>
            <Controller
              control={control}
              name="depreciation_account"
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ?? 0}
                  label={dict.attributes.depreciation_account}
                >
                  <MenuItem value="" disabled>
                    اختر الحساب الرئيسي{" "}
                  </MenuItem>
                  {accounts.map((acc: any) => (
                    <MenuItem key={acc.id} value={acc.id}>
                      {acc.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />{" "}
            <FormHelperText>
              {errors.depreciation_account?.message}
            </FormHelperText>
          </FormControl>
        </Grid>

        {/* Accumulated Depreciation Account */}
        <Grid size={{ xs: 12, md: 6 }}>
          <FormControl error={!!errors.depreciation_account} fullWidth>
            <InputLabel shrink>
              {dict.attributes.accumulated_depreciation_account}
            </InputLabel>
            <Controller
              control={control}
              name="accumulated_depreciation_account"
              render={({ field }) => (
                <Select
                  {...field}
                  value={field.value ?? 0}
                  label={dict.attributes.accumulated_depreciation_account}
                >
                  <MenuItem value="" disabled>
                    اختر الحساب الرئيسي{" "}
                  </MenuItem>
                  {accounts.map((acc: any) => (
                    <MenuItem key={acc.id} value={acc.id}>
                      {acc.name}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />{" "}
            <FormHelperText>
              {errors.accumulated_depreciation_account?.message}
            </FormHelperText>
          </FormControl>
        </Grid>

        {/* Cost Center */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="cost_center_id"
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label={dict.attributes.cost_center_id}
                fullWidth
                error={!!errors.cost_center_id}
                helperText={errors.cost_center_id?.message}
              />
            )}
          />
        </Grid>

        {/* Project */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            control={control}
            name="project_id"
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label={dict.attributes.project_id}
                fullWidth
                error={!!errors.project_id}
                helperText={errors.project_id?.message}
              />
            )}
          />
        </Grid>

        {/* Notes */}
        <Grid size={12}>
          <Controller
            control={control}
            name="notes"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.notes}
                fullWidth
                multiline
                rows={3}
                error={!!errors.notes}
                helperText={errors.notes?.message}
              />
            )}
          />
        </Grid>

        {/* Submit Button */}
        <Grid display="flex" justifyContent="flex-end">
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isSubmitting || loading}
            startIcon={
              isSubmitting || loading ? (
                <CircularProgress size={18} />
              ) : (
                <SaveAsIcon />
              )
            }
          >
            {isEditMode ? dict.actions.update : dict.buttons.save}
          </Button>
        </Grid>
      </Grid>

      {snackbar && (
        <SnackbarAlert
          message={snackbar.message}
          severity={snackbar.severity}
        />
      )}
    </Box>
  );
};

export default FixedAssetForm;
