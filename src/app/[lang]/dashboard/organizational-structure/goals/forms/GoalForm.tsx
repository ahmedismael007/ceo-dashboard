import SnackbarAlert from "@/components/Snackbar";
import useSubmit from "@/hooks/useSubmit";
import { Box } from "@mui/system";
import React from "react";
import { useForm } from "react-hook-form";
import { getGoalSchema, GoalFormValues } from "./goalSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import { Button, TextField } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";

interface VisionFormProps {
  dict: any;
  lang: string;
  goal?: any;
  onSaved?: (data: any) => void;
}

const GoalForm: React.FC<VisionFormProps> = ({ dict, lang, goal, onSaved }) => {
  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GoalFormValues>({
    resolver: zodResolver(getGoalSchema(dict, lang)),
    defaultValues: goal
      ? {
          title: {
            [lang]: goal.title?.[lang] || "",
            en: goal.title?.en || "",
          },
          description: {
            [lang]: goal.description?.[lang] || "",
            en: goal.description?.en || "",
          },
        }
      : {},
  });

  const { submit, loading } = useSubmit({
    resource: "project-management/goals",
    mode: goal ? "update" : "create",
    id: goal?.id,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.messages?.[lang] || "تم الحفظ بنجاح ✅",
        severity: "success",
      });
      onSaved?.(res);
    },
    onError: (error: AxiosError<any>) => {
      setSnackbar({
        message: error.response?.data?.message || "Something went wrong 😢",
        severity: "error",
      });
    },
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(submit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}
    >
      <TextField
        label={dict.attributes.title_locale}
        placeholder={dict.attributes.title_locale}
        {...register(`title.${lang}`)}
        error={!!errors.title?.[lang]}
        helperText={errors.title?.[lang]?.message}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": { borderRadius: 4 },
        }}
      />
      <TextField
        label={dict.attributes.title_en}
        placeholder={dict.attributes.title_en}
        {...register(`title.en`)}
        error={!!errors.title?.en}
        helperText={errors.title?.en?.message}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": { borderRadius: 4 },
        }}
      />
      <TextField
        multiline
        rows={4}
        label={dict.attributes.description_locale}
        placeholder={dict.attributes.description_locale}
        {...register(`description.${lang}`)}
        error={!!errors.description?.[lang]}
        helperText={errors.description?.[lang]?.message}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": { borderRadius: 4 },
        }}
      />
      <TextField
        multiline
        rows={4}
        label={dict.attributes.description_en}
        placeholder={dict.attributes.description_en}
        {...register("description.en")}
        error={!!errors.description?.en}
        helperText={errors.description?.en?.message}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": { borderRadius: 4 },
        }}
      />

      <Button
        variant="contained"
        type="submit"
        fullWidth
        loading={loading}
        disabled={loading}
        endIcon={<SaveIcon />}
      >
        {dict.buttons.save}
      </Button>

      {snackbar && (
        <SnackbarAlert
          message={snackbar.message}
          severity={snackbar.severity}
        />
      )}
    </Box>
  );
};

export default GoalForm;
