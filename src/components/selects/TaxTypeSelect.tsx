"use client";

import { getTaxTypeOptions } from "@/data/taxes.data";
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

export default function TaxTypeSelect({
  dict,
  control,
  errors,
  lang,
  size,
  name,
  label,
}: PreDefinedSelectProps) {
  const taxTypeOptions = getTaxTypeOptions(dict);
  return (
    <Controller
      control={control}
      name={name ?? "tax_type"}
      render={({ field, fieldState: { error } }) => (
        <FormControl error={!!error} fullWidth>
          <InputLabel shrink>{label ?? dict.attributes.tax_type}</InputLabel>

          <Select
            {...field}
            value={field.value ?? ""}
            displayEmpty
            label={label ?? dict.attributes.tax_type}
            size={size}
          >
            <MenuItem value="" disabled>
              {dict.options.select_tax_type}
            </MenuItem>
            {taxTypeOptions?.map((o: any) => (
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
