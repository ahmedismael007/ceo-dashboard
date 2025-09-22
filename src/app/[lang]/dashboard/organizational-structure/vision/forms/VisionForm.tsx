import SnackbarAlert from "@/components/Snackbar";
import useSubmit from "@/hooks/useSubmit";
import { Box, Button, TextField } from "@mui/material";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { getVisionSchema, VisionFormValues } from "./visionSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import SaveIcon from "@mui/icons-material/Save";

interface VisionFormProps {
  dict: any;
  lang: string;
  vision?: any;
  onSaved?: (data: any) => void;
}

const VisionForm: React.FC<VisionFormProps> = ({
  dict,
  lang,
  vision,
  onSaved,
}) => {
  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<VisionFormValues>({
    resolver: zodResolver(getVisionSchema(dict, lang)),
    defaultValues: vision
      ? {
          description: {
            [lang]: vision.description?.[lang] || "",
            en: vision.description?.en || "",
          },
        }
      : {},
  });

  // Reset form when vision changes
  useEffect(() => {
    if (vision) {
      reset({
        description: {
          [lang]: vision.description?.[lang] || "",
          en: vision.description?.en || "",
        },
      });
    }
  }, [vision, lang, reset]);

  const { submit, loading } = useSubmit({
    resource: "project-management/visions",
    mode: vision ? "update" : "create",
    id: vision?.id,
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

export default VisionForm;
