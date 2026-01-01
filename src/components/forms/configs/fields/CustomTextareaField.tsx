import { Controller } from "react-hook-form";
import { FormHelperText, InputLabel, OutlinedInput } from "@mui/material";
import { Box } from "@mui/system";
import { TextareaField } from "../types";

export default function CustomTextareaField({
  control,
  name,
  label,
  required,
  type,
  rows,
}: TextareaField) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Box display={"flex"} gap={2}>
          <Box sx={{ width: "180px" }}>
            <InputLabel required={required}>{label}</InputLabel>
          </Box>
          <OutlinedInput
            {...field}
            type={type ?? "text"}
            error={!!error}
            fullWidth
            multiline
            rows={rows ?? 3}
          />
          {error && <FormHelperText>{error.message}</FormHelperText>}
        </Box>
      )}
    />
  );
}
