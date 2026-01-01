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
import { useIndex, show } from "@/lib/api/apiService"; // ✅ import show
import { FormProps } from "@/types/globals";
import { getBuffetSchema, BuffetFormValues } from "./BuffetSchema";

export default function BuffetForm({
  dict,
  lang,
  defaultValues,
}: FormProps<BuffetFormValues>) {
  const params = useParams();
  const buffetId = params?.id as string | undefined;
  const { res: branchesData } = useIndex("buffet/branches");

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const [loading, setLoading] = React.useState(false);

  const { submit } = useSubmit({
    resource: "buffet/buffet",
    mode: buffetId ? "update" : "create",

    id: buffetId,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.message || "تم الحفظ بنجاح ✅",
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

  const schema = getBuffetSchema(dict, lang);

  const {
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BuffetFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  // ✅ Fetch existing buffet data by ID
  React.useEffect(() => {
    const fetchBuffet = async () => {
      if (!buffetId) return;
      setLoading(true);
      try {
        const { data } = await show<BuffetFormValues>(
          "buffet/buffet",
          buffetId
        );
        reset({
          ...data,
          branch_id: data.branch_id,
        });
      } catch (err) {
        console.error(err);
        setSnackbar({
          message: "فشل تحميل بيانات البوفيه 😢",
          severity: "error",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchBuffet();
  }, [buffetId, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Name */}
      <FormControl error={!!errors.name?.ar}>
        <Controller
          control={control}
          name="name.ar"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item}
              helperText={errors.name?.ar?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* English Name */}
      <FormControl error={!!errors.name?.en}>
        <Controller
          control={control}
          name="name.en"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item_en}
              helperText={errors.name?.en?.message as string | undefined}
              disabled={loading}
            />
          )}
        />
      </FormControl>

      {/* Branch Selection */}
      <FormControl fullWidth error={!!errors.branch_id}>
        <InputLabel id="branch-label">{dict.buffet.buffet_breanch}</InputLabel>
        <Controller
          control={control}
          name="branch_id"
          defaultValue={0}
          render={({ field }) => (
            <Select
              {...field}
              labelId="branch-label"
              label={dict.buffet.buffet_breanch}
              value={field.value || ""}
              onChange={(e) => field.onChange(Number(e.target.value))}
              disabled={loading}
            >
              {/* <MenuItem value="">
                <em>اختر الفرع</em>
              </MenuItem> */}
              {Array.isArray(branchesData) &&
                branchesData.map((branch: any) => (
                  <MenuItem key={branch.id} value={branch.id}>
                    <h1 className="">{branch.name[lang]}</h1>
                  </MenuItem>
                ))}
            </Select>
          )}
        />
        <FormHelperText>
          {errors.branch_id?.message as string | undefined}
        </FormHelperText>
      </FormControl>

      {/* Submit Button */}
      <Box className="md:col-span-2" display="flex" justifyContent="end">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting || loading}
          startIcon={<SaveAsIcon />}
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
