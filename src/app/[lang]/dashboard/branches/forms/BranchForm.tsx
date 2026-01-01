import SnackbarAlert from "@/components/common/Snackbar";
import useSubmit from "@/hooks/useSubmit";
import {
  Box,
  Button,
  TextField,
  Typography,
  Switch,
  FormControlLabel,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useIndex } from "@/lib/api/apiService";
import { z } from "zod";

const getBranchSchema = (dict: any, lang: string) => {
  return z.object({
    name: z.object({
      [lang]: z
        .string()
        .min(1, dict.validation?.name_required || "Name is required"),
      en: z
        .string()
        .min(
          1,
          dict.validation?.name_en_required || "English name is required"
        ),
    }),
    code: z
      .string()
      .min(1, dict.validation?.code_required || "Branch code is required"),
    city: z
      .string()
      .min(1, dict.validation?.city_required || "City is required"),
    country_id: z
      .string()
      .min(1, dict.validation?.country_required || "Country is required"),
    manager_id: z.string().optional(),
    street: z.string().optional(),
    district: z.string().optional(),
    building_number: z.string().optional(),
    postal_code: z.string().optional(),
    lat: z.string().optional(),
    long: z.string().optional(),
    status: z.boolean(),
  });
};

type BranchFormValues = z.infer<ReturnType<typeof getBranchSchema>>;
import { zodResolver } from "@hookform/resolvers/zod";
import { AxiosError } from "axios";
import SaveIcon from "@mui/icons-material/Save";

interface BranchFormProps {
  dict: any;
  lang: string;
  branch?: any;
  onSaved?: (data: any) => void;
}

const BranchForm: React.FC<BranchFormProps> = ({
  dict,
  lang,
  branch,
  onSaved,
}) => {
  const [snackbar, setSnackbar] = React.useState<{
    message: string;
    severity: "success" | "error" | "warning" | "info";
  } | null>(null);

  // Fetch users and countries for dropdowns
  const { data: users, isLoading: usersLoading } = useIndex("users");
  const { data: countries, isLoading: countriesLoading } =
    useIndex("countries");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    control,
    formState: { errors },
  } = useForm<BranchFormValues>({
    resolver: zodResolver(getBranchSchema(dict, lang)),
    defaultValues: branch
      ? {
          name: {
            [lang]: branch.name?.[lang] || "",
            en: branch.name?.en || "",
          },
          code: branch.code || "",
          city: branch.city || "",
          country_id: branch.country_id?.toString() || "",
          manager_id: branch.manager_id?.toString() || "",
          street: branch.street || "",
          district: branch.district || "",
          building_number: branch.building_number || "",
          postal_code: branch.postal_code || "",
          lat: branch.lat || "",
          long: branch.long || "",
          status: branch.status || true,
        }
      : {
          name: {
            [lang]: "",
            en: "",
          },
          code: "",
          city: "",
          country_id: "",
          manager_id: "",
          street: "",
          district: "",
          building_number: "",
          postal_code: "",
          lat: "",
          long: "",
          status: true,
        },
  });

  // Reset form when branch changes
  useEffect(() => {
    if (branch) {
      reset({
        name: {
          [lang]: branch.name?.[lang] || "",
          en: branch.name?.en || "",
        },
        code: branch.code || "",
        city: branch.city || "",
        country_id: branch.country_id?.toString() || "",
        manager_id: branch.manager_id?.toString() || "",
        street: branch.street || "",
        district: branch.district || "",
        building_number: branch.building_number || "",
        postal_code: branch.postal_code || "",
        lat: branch.lat || "",
        long: branch.long || "",
        status: branch.status === "active" || branch.status === true,
      });
    }
  }, [branch, lang, reset]);

  const onSubmit = async (data: BranchFormValues) => {
    try {
      // Prepare form data with proper types
      const formData: any = {
        name: data.name,
        code: data.code,
        city: data.city,
        status: data.status === true ? "active" : "inactive",
      };

      // Add country_id if selected
      if (data.country_id && data.country_id !== "") {
        formData.country_id = parseInt(data.country_id);
      }

      // Add manager_id if selected
      if (data.manager_id && data.manager_id !== "") {
        formData.manager_id = parseInt(data.manager_id);
      }

      // Add optional fields only if they have values
      if (data.street && data.street !== "") formData.street = data.street;
      if (data.district && data.district !== "")
        formData.district = data.district;
      if (data.building_number && data.building_number !== "")
        formData.building_number = parseInt(data.building_number);
      if (data.postal_code && data.postal_code !== "")
        formData.postal_code = data.postal_code;
      if (data.lat && data.lat !== "") formData.lat = data.lat;
      if (data.long && data.long !== "") formData.long = data.long;

      console.log("🔍 Form data being sent:", formData);
      await submit(formData);
    } catch (error: any) {
      console.error("🔥 Form submission error:", error);
      console.error("🔥 Error response:", error.response?.data);
      setSnackbar({
        message:
          error.response?.data?.message || error.message || "An error occurred",
        severity: "error",
      });
    }
  };

  const { submit, loading } = useSubmit({
    resource: "branches",
    mode: branch?.id ? "update" : "create",
    id: branch?.id,
    onSuccess: (res: any) => {
      setSnackbar({
        message: res.messages?.[lang] || "تم الحفظ بنجاح ",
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
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}
    >
      {/* Name Fields */}
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        {dict.attributes?.branch_name || "Branch Name"}
      </Typography>

      <TextField
        label={dict.attributes?.name_locale || `Name (${lang.toUpperCase()})`}
        placeholder={
          dict.attributes?.name_locale || `Name (${lang.toUpperCase()})`
        }
        {...register(`name.${lang}`)}
        error={!!errors.name?.[lang]}
        helperText={errors.name?.[lang]?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <TextField
        label={dict.attributes?.name_en || "Name (English)"}
        placeholder={dict.attributes?.name_en || "Name (English)"}
        {...register("name.en")}
        error={!!errors.name?.en}
        helperText={errors.name?.en?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      {/* Basic Info */}
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        {dict.attributes?.basic_info || "Basic Information"}
      </Typography>

      <TextField
        label={dict.attributes?.code || "Branch Code"}
        placeholder={dict.attributes?.code || "Branch Code"}
        {...register("code")}
        error={!!errors.code}
        helperText={errors.code?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <FormControl
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      >
        <InputLabel>{dict.attributes?.country || "Country"}</InputLabel>
        <Controller
          name="country_id"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              label={dict.attributes?.country || "Country"}
              disabled={countriesLoading}
              error={!!errors.country_id}
              value={field.value || ""}
            >
              <MenuItem value="">
                <em>{dict.attributes?.select_country || "Select Country"}</em>
              </MenuItem>
              {countries?.map((country: any) => (
                <MenuItem key={country.id} value={country.id.toString()}>
                  {country.name}
                </MenuItem>
              ))}
            </Select>
          )}
        />
        {errors.country_id && (
          <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
            {errors.country_id.message}
          </Typography>
        )}
      </FormControl>

      <TextField
        label={dict.attributes?.city || "City"}
        placeholder={dict.attributes?.city || "City"}
        {...register("city")}
        error={!!errors.city}
        helperText={errors.city?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <FormControl
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      >
        <InputLabel>{dict.attributes?.manager || "Manager"}</InputLabel>
        <Controller
          name="manager_id"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              label={dict.attributes?.manager || "Manager"}
              disabled={usersLoading}
            >
              <MenuItem value="">
                <em>{dict.attributes?.no_manager || "No Manager"}</em>
              </MenuItem>
              {users?.map((user: any) => (
                <MenuItem key={user.id} value={user.id.toString()}>
                  {user.display_name || user.name || user.username}
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </FormControl>

      {/* Address Info */}
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        {dict.attributes?.address_info || "Address Information"}
      </Typography>

      <TextField
        label={dict.attributes?.street || "Street"}
        placeholder={dict.attributes?.street || "Street"}
        {...register("street")}
        error={!!errors.street}
        helperText={errors.street?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <TextField
        label={dict.attributes?.district || "District"}
        placeholder={dict.attributes?.district || "District"}
        {...register("district")}
        error={!!errors.district}
        helperText={errors.district?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <TextField
        label={dict.attributes?.building_number || "Building Number"}
        placeholder={dict.attributes?.building_number || "Building Number"}
        {...register("building_number")}
        error={!!errors.building_number}
        helperText={errors.building_number?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <TextField
        label={dict.attributes?.postal_code || "Postal Code"}
        placeholder={dict.attributes?.postal_code || "Postal Code"}
        {...register("postal_code")}
        error={!!errors.postal_code}
        helperText={errors.postal_code?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      {/* Location Info */}
      <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
        {dict.attributes?.location_info || "Location Information"}
      </Typography>

      <TextField
        label={dict.attributes?.latitude || "Latitude"}
        placeholder={dict.attributes?.latitude || "Latitude"}
        {...register("lat")}
        error={!!errors.lat}
        helperText={errors.lat?.message}
        fullWidth
        sx={{ "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
      />

      <TextField
        label={dict.attributes?.longitude || "Longitude"}
        placeholder={dict.attributes?.longitude || "Longitude"}
        {...register("long")}
        error={!!errors.long}
        helperText={errors.long?.message}
      />

      {/* Status */}
      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Switch
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            }
            label={dict.attributes?.status || "Active"}
            sx={{ mt: 1 }}
          />
        )}
      />

      <Button
        variant="contained"
        type="submit"
        loading={loading}
        disabled={loading}
        endIcon={<SaveIcon />}
        sx={{ mt: 3 }}
      >
        {dict.buttons?.save || "Save"}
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

export default BranchForm;
