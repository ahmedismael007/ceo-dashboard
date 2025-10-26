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
  Typography,
} from "@mui/material";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import SnackbarAlert from "@/components/Snackbar";
import { useSubmit } from "@/hooks/useSubmit";
import { FormProps } from "@/types/globals";
import { getBuffetSchema, BuffetFormValues } from "../../forms/BuffetSchema";

export default function CatForms({
  dict,
  lang,
  defaultValues,
}: FormProps<BuffetFormValues>) {
  const params = useParams();

  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const { submit } = useSubmit({
    resource: "buffet/buffet-items",
    mode: defaultValues ? "update" : "create",
    id: params?.id as string,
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

  React.useEffect(() => {
    if (defaultValues) {
      // ensure reset keeps the same shape
      reset({ ...defaultValues });
    }
  }, [defaultValues, reset]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-7"
    >
      {/* Arabic Name (title[lang]) */}
      <FormControl error={!!errors.name?.[lang]}>
        <Controller
          control={control}
          name={`name.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_item}
              helperText={errors.name?.[lang]?.message as string | undefined}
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
            />
          )}
        />
      </FormControl>

      {/* Arabic Description */}
      <FormControl error={!!errors.description?.[lang]}>
        <Controller
          control={control}
          name={`description.${lang}`}
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_desc_ar}
              helperText={
                errors.description?.[lang]?.message as string | undefined
              }
            />
          )}
        />
      </FormControl>

      {/* English Description */}
      <FormControl error={!!errors.description?.en}>
        <Controller
          control={control}
          name="description.en"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              label={dict.buffet.buffet_desc_en}
              helperText={errors.description?.en?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      <FormControl error={!!errors.is_active}>
        <Controller
          control={control}
          name="is_active"
          defaultValue={undefined}
          render={({ field }) => (
            <Select {...field} displayEmpty>
              <MenuItem value="" disabled>
                {dict.messages.select_status}
              </MenuItem>
              <MenuItem value={dict.buffet.buffet_active}>
                {dict.buffet.buffet_active}
              </MenuItem>
              <MenuItem value={dict.buffet.buffet_inactive}>
                {dict.buffet.buffet_inActive}
              </MenuItem>
            </Select>
          )}
        />
        <InputLabel>{dict.buffet.buffet_status}</InputLabel>

        <FormHelperText>
          {errors.buffet_category_id?.message as string}
        </FormHelperText>
      </FormControl>
      {/* Buffet (buffet_id) */}
      <FormControl error={!!errors.buffet_category_id}>
        <Controller
          control={control}
          name="buffet_category_id"
          defaultValue={undefined}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ?? ""}
              displayEmpty
              label={dict.buffet.add_buffet_category}
            >
              <MenuItem value=" buffet_category_id" disabled>
                {dict.buffet.add_buffet_category}
              </MenuItem>
              {/* Replace these with real options */}
            </Select>
          )}
        />
        <InputLabel>{dict.buffet.add_buffet_category}</InputLabel>

        <FormHelperText>
          {errors.buffet_category_id?.message as string}
        </FormHelperText>
      </FormControl>

      {/* From */}

      <FormControl error={!!errors.from}>
        <Typography
          sx={{
            color: "text.primary",
          }}
        >
          {dict.buffet.buffet_time_from}
        </Typography>
        <Controller
          control={control}
          name="from"
          defaultValue="12:00"
          render={({ field }) => (
            <TextField
              {...field}
              type="time"
              label={dict.buffet.from}
              helperText={errors.from?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      {/* To */}
      <FormControl error={!!errors.to}>
        <Typography
          sx={{
            color: "text.primary",
          }}
        >
          {dict.buffet.buffet_time_to}
        </Typography>
        <Controller
          control={control}
          name="to"
          defaultValue=""
          render={({ field }) => (
            <TextField
              {...field}
              type="time"
              label={dict.buffet.to}
              InputLabelProps={{ shrink: true }}
              helperText={errors.to?.message as string | undefined}
            />
          )}
        />
      </FormControl>

      {/* Type — uses dict.buffet.buffet_employee and 'vip' (keeps same) */}
      <FormControl error={!!errors.type}>
        <Controller
          control={control}
          name="type"
          defaultValue={""}
          render={({ field }) => (
            <Select {...field} displayEmpty>
              <MenuItem value="" disabled>
                {dict.messages.select_type}
              </MenuItem>
              <MenuItem value={dict.buffet.buffet_employee}>
                {dict.buffet.buffet_employee}
              </MenuItem>
              <MenuItem value={"vip"}>
                {dict.buffet.buffet_vip ?? "VIP"}
              </MenuItem>
            </Select>
          )}
        />
        <InputLabel>{dict.buffet.buffet_allow_to}</InputLabel>

        <FormHelperText>{errors.type?.message as string}</FormHelperText>
      </FormControl>

      <FormControl error={!!errors.price}>
        <Controller
          control={control}
          name="price"
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label={dict.buffet.buffet_price}
              helperText={errors.price?.message as string | undefined}
              InputLabelProps={{ shrink: true }}
            />
          )}
        />
      </FormControl>

      {/* Submit */}
      <Box className="md:col-span-2" display="flex" justifyContent="end">
        <Button
          type="submit"
          variant="contained"
          color="primary"
          disabled={isSubmitting}
          startIcon={<SaveAsIcon />}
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
