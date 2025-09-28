"use client";
import { FormProps } from "@/types/globals";
import React from "react";
import { CostCenterFormValues, getCostCenterSchema } from "./costCenterSchema";
import { useParams } from "next/navigation";
import useSubmit from "@/hooks/useSubmit";
import { AxiosError } from "axios";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { show } from "@/lib/api/apiService";
import { normalizeFormData } from "@/lib/utils/normalizeFormData";
import { Box, Button, TextField } from "@mui/material";
import SnackbarAlert from "@/components/Snackbar";
import SaveAsIcon from "@mui/icons-material/SaveAs";

const CostCenterForm = ({ dict, lang }: FormProps<CostCenterFormValues>) => {
  const params = useParams();

  const isEditMode = Boolean(params.id);

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const emptyDefaults: CostCenterFormValues = {
    name: { ar: "", en: "" },
  };

  const { submit, loading } = useSubmit({
    resource: "accounting/cost-centers",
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
  } = useForm<CostCenterFormValues>({
    resolver: zodResolver(getCostCenterSchema(dict, lang)),
    defaultValues: emptyDefaults,
  });

  React.useEffect(() => {
    if (isEditMode) {
      (async () => {
        const { data } = await show<CostCenterFormValues>(
          "accounting/cost-centers",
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
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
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
};

export default CostCenterForm;
