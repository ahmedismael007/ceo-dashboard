"use client";

import { getActivityOptions } from "@/data/activity.data";
import { PreDefinedSelectProps } from "@/types/globals";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import React from "react";
import { Controller } from "react-hook-form";

export default function BankAccountTypeSelect({
  dict,
  control,
  errors,
  lang,
  size,
  name,
  label,
}: PreDefinedSelectProps) {
  const activityOptions = getActivityOptions(dict);
  return (
    <Controller
      control={control}
      name={name ?? "activity"}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          <InputLabel shrink>{label ?? dict.attributes.activity}</InputLabel>

          <Select
            {...field}
            value={field.value ?? ""}
            displayEmpty
            label={label ?? dict.attributes.activity}
            size={size}
          >
            <MenuItem value="" disabled>
              {dict.options.select_activity}
            </MenuItem>
            {activityOptions?.map((o: any) => (
              <MenuItem key={o.id} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>{error?.message}</FormHelperText>
        </FormControl>
      )}
    />
  );
}
