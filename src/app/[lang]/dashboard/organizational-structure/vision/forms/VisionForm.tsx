import SnackbarAlert from "@/components/Snackbar";
import useSubmit from "@/hooks/useSubmit";
import { Box, Button, TextField, Typography, Avatar } from "@mui/material";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { getVisionSchema, VisionFormValues } from "./visionSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import SaveIcon from "@mui/icons-material/Save";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ImageIcon from "@mui/icons-material/Image";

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

  const [selectedImage, setSelectedImage] = React.useState<File | null>(null);
  const [imagePreview, setImagePreview] = React.useState<string | null>(
    vision?.media_url || null
  );
  const fileInputRef = React.useRef<HTMLInputElement>(null);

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
      // Update image preview
      if (vision.media_url) {
        setImagePreview(vision.media_url);
      } else {
        setImagePreview(null);
      }
      setSelectedImage(null);
    }
  }, [vision, lang, reset]);

  // Handle image selection
  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setSnackbar({
          message: "يرجى اختيار ملف صورة صحيح",
          severity: "error",
        });
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setSnackbar({
          message: "حجم الصورة يجب أن يكون أقل من 5 ميجابايت",
          severity: "error",
        });
        return;
      }

      setSelectedImage(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle image removal
  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(vision?.media_url || null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Custom submit function to handle image upload
  const handleFormSubmit = async (data: VisionFormValues) => {
    console.log("🔍 Vision data for submit:", vision);
    console.log("🔍 Vision ID:", vision?.id);
    console.log("🔍 Form data:", data);

    // If there's an image selected, use FormData approach
    if (selectedImage) {
      const formData = new FormData();

      // Add text data
      formData.append("description[ar]", data.description[lang] || "");
      formData.append("description[en]", data.description.en || "");

      // For update mode, add _method field to simulate PUT request
      if (vision?.id) {
        formData.append("_method", "PUT");
        console.log("🔍 Update mode with image - Vision ID:", vision.id);
      } else {
        console.log("🔍 Create mode with image");
      }

      // Add image
      formData.append("media", selectedImage);
      console.log(
        "🔍 Image selected for upload:",
        selectedImage.name,
        selectedImage.size
      );

      // Debug FormData contents
      console.log("🔍 FormData contents:");
      for (let [key, value] of formData.entries()) {
        console.log(`${key}:`, value);
      }

      // Submit using FormData
      submitFormData(formData);
    } else {
      // No image selected, use regular API
      console.log("🔍 No image selected, using regular API");
      submit(data);
    }
  };

  // Regular submit for text-only data
  const { submit, loading } = useSubmit({
    resource: "project-management/visions",
    mode: vision?.id ? "update" : "create",
    id: vision?.id,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.messages?.[lang] || "تم الحفظ بنجاح ✅",
        severity: "success",
      });

      // Close the popup after successful submission
      setTimeout(() => {
        onSaved?.(res);
      }, 1500); // Wait 1.5 seconds to show success message
    },
    onError: (error: AxiosError<any>) => {
      setSnackbar({
        message: error.response?.data?.message || "Something went wrong 😢",
        severity: "error",
      });
    },
  });

  // FormData submit for image uploads
  const { submit: submitFormData, loading: loadingFormData } = useSubmit({
    resource: vision?.id
      ? `project-management/visions/${vision.id}`
      : "project-management/visions",
    mode: "create", // Always use create mode for FormData (POST request)
    id: undefined,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.messages?.[lang] || "تم الحفظ بنجاح ✅",
        severity: "success",
      });

      // Close the popup after successful submission
      setTimeout(() => {
        onSaved?.(res);
      }, 1500); // Wait 1.5 seconds to show success message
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
      onSubmit={handleSubmit(handleFormSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 1.5, width: "100%" }}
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

      {/* Image Upload Section */}
      <Box sx={{ mt: 1, mb: 1 }}>
        <Typography
          variant="subtitle1"
          sx={{ mb: 1.5, display: "flex", alignItems: "center", gap: 1 }}
        >
          <ImageIcon />
          {dict?.attributes?.image || "صورة الرؤية"}
        </Typography>

        {/* Image Preview - Only show if there's an actual image */}
        {imagePreview && (
          <Box sx={{ mb: 1.5, textAlign: "center" }}>
            <Avatar
              src={imagePreview}
              sx={{
                width: 80,
                height: 80,
                mx: "auto",
                mb: 1,
                border: "2px solid #e0e0e0",
              }}
            />
            <Button
              variant="outlined"
              color="error"
              size="small"
              onClick={handleRemoveImage}
              sx={{ mt: 0.5 }}
            >
              {dict?.buttons?.remove || "إزالة الصورة"}
            </Button>
          </Box>
        )}

        {/* Upload Button */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          style={{ display: "none" }}
          ref={fileInputRef}
        />
        <Button
          variant="outlined"
          fullWidth
          onClick={() => fileInputRef.current?.click()}
          startIcon={<CloudUploadIcon />}
          sx={{
            borderRadius: 4,
            borderStyle: "dashed",
            borderWidth: 2,
            py: 1.5,
            "&:hover": {
              borderStyle: "dashed",
              borderWidth: 2,
            },
          }}
        >
          {imagePreview
            ? dict?.buttons?.change_image || "تغيير الصورة"
            : dict?.buttons?.upload_image || "اختر صورة للرؤية"}
        </Button>

        <Typography
          variant="caption"
          color="textSecondary"
          sx={{ mt: 0.5, display: "block" }}
        >
          {dict?.validation?.image_requirements ||
            "الحد الأقصى: 5 ميجابايت. الصيغ المدعومة: JPG, PNG, GIF"}
        </Typography>
      </Box>

      <Button
        variant="contained"
        type="submit"
        fullWidth
        loading={loading || loadingFormData}
        disabled={loading || loadingFormData}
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
