"use client";
import React from "react";
import { CustomerFormValues, getCustomerSchema } from "./customerSchema";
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
  Typography,
} from "@mui/material";
import SnackbarAlert from "@/components/Snackbar";
import SaveAsIcon from "@mui/icons-material/SaveAs";

const CustomerForm = ({ dict, lang }: { dict: any; lang: string }) => {
  const params = useParams();

  const isEditMode = Boolean(params.id);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: CustomerFormValues = {
    name: "",
    phone: "",
    email: "",
    country: "",
    is_vat_registered: false,
    tax_number: "",
    building_number: "",
    street: "",
    district: "",
    city: "",
    postal_code: "",
  };

  const { submit, loading } = useSubmit({
    resource: "accounting/customers",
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
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(getCustomerSchema(dict, lang)),
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<CustomerFormValues>(
          "accounting/customers",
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
      className="grid grid-cols-1 gap-5"
    >
      <Box className="grid grid-cols-2 gap-5">
        <Typography color="primary" variant="h5" className="md:col-span-2">
          {dict.attributes.customer_data}
        </Typography>

        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.customer_name}
              helperText={errors.name?.message}
              error={Boolean(errors.name)}
            />
          )}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.phone}
              helperText={errors.phone?.message}
              error={Boolean(errors.phone)}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.email}
              helperText={errors.email?.message}
              error={Boolean(errors.email)}
            />
          )}
        />
        <Controller
          control={control}
          name="country"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.country}
              helperText={errors.country?.message}
              error={Boolean(errors.country)}
            />
          )}
        />

        <FormControl error={!!errors.is_vat_registered}>
          <InputLabel shrink>{dict.attributes.is_vat_registered}</InputLabel>
          <Controller
            control={control}
            name="is_vat_registered"
            render={({ field }) => (
              <Select
                {...field}
                value={field.value ?? ""}
                displayEmpty
                label={dict.attributes.is_vat_registered}
                error={Boolean(errors.is_vat_registered)}
              >
                <MenuItem value={1}>{dict.options.vat_registered}</MenuItem>
                <MenuItem value={0}>{dict.options.vat_not_registered}</MenuItem>
              </Select>
            )}
          />
          <FormHelperText>{errors.is_vat_registered?.message}</FormHelperText>
        </FormControl>
        <Controller
          control={control}
          name="tax_number"
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.attributes.tax_number}
              helperText={errors.tax_number?.message}
            />
          )}
        />
      </Box>

      <Box className="grid grid-cols-2 gap-5">
        <Typography color="primary" variant="h5" className="md:col-span-2">
          {dict.attributes.address}
        </Typography>

        <Box className="  grid gird-cols-1 gap-5">
          <Controller
            control={control}
            name="building_number"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.building_number}
                helperText={errors.building_number?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="street"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.street}
                helperText={errors.street?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="district"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.district}
                helperText={errors.district?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="city"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.city}
                helperText={errors.city?.message}
              />
            )}
          />
          <Controller
            control={control}
            name="postal_code"
            render={({ field }) => (
              <TextField
                {...field}
                label={dict.attributes.postal_code}
                helperText={errors.postal_code?.message}
              />
            )}
          />
        </Box>
      </Box>

      <Box display={"flex"} justifyContent={"end"}>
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

export default CustomerForm;
