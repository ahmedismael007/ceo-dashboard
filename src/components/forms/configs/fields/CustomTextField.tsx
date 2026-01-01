import { Controller } from "react-hook-form";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  InputLabel,
  OutlinedInput,
} from "@mui/material";
import { Box } from "@mui/system";
import { TextField } from "../types";

export function CustomTextField({
  control,
  name,
  label,
  required,
  type,
}: TextField) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          <Box display={"flex"} alignItems={"center"} gap={2}>
            <Box sx={{ width: "180px" }}>
              <FormLabel required={required}>{label}</FormLabel>
            </Box>
            <OutlinedInput
              {...field}
              type={type ?? "text"}
              error={!!error}
              fullWidth
            />
          </Box>
          <Box display={"flex"}>
            <Box sx={{ width: "180px" }}> </Box>
            {error && <FormHelperText>{error.message}</FormHelperText>}
          </Box>
        </FormControl>
      )}
    />
  );
}
