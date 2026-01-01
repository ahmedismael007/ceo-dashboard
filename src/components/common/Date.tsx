import { FormControl } from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";
import { Controller, Control } from "react-hook-form";

interface DynamicDateProps {
  name: string;
  label: string;
  control: Control<any>;
  errors?: any;
  size?: "small" | "medium" | undefined;
  sx?: any;
}

export default function Date({
  name,
  label,
  control,
  errors,
  size,
  sx,
}: DynamicDateProps) {
  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        render={({ field, fieldState: { error } }) => (
          <DatePicker
            {...field}
            value={field.value ? dayjs(field.value) : null}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.toDate() : null);
            }}
            slotProps={{
              textField: {
                label,
                fullWidth: true,
                error: !!error,
                helperText: error?.message,
                size: size,
              },
            }}
            sx={{ m: 0, ...sx }}
          />
        )}
      />
    </FormControl>
  );
}
